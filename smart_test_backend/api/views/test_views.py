from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from api.models import Question, Subject
from api.models import Result
from django.contrib.auth.models import User


from api.serializers import QuestionSerializer, SubjectSerializer, AddQuestionSerializer
import random
from rest_framework.generics import RetrieveUpdateAPIView


# In-memory user session
user_progress = {}

class SubjectListView(APIView):
    def get(self, request):
        subjects = Subject.objects.all()
        serializer = SubjectSerializer(subjects, many=True)
        return Response(serializer.data)

class AddQuestionView(APIView):
    def post(self, request):
        serializer = AddQuestionSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class StartTestView(APIView):
    def post(self, request):
        subject_id = request.data.get("subject_id")
        user_id = request.data.get("user_id", "anonymous")

        user_progress[user_id] = {
            "subject_id": subject_id,
            "history": [],  # (level, correct)
            "seen_questions": set(),
            "current_level": "medium",
            "status": "",
            "hard_count": 0,
            "medium_count": 0,
            "easy_count": 0,
            "easy_wrong": 0
        }
        return Response({"message": "Test started"})

class NextQuestionView(APIView):
    def get(self, request):
        user_id = request.query_params.get("user_id", "anonymous")
        progress = user_progress.get(user_id)

        if not progress:
            return Response({"error": "Start test first."}, status=400)

        level = progress["current_level"]
        subject_id = progress["subject_id"]

        questions = Question.objects.filter(subject_id=subject_id, difficulty=level).exclude(id__in=progress["seen_questions"])

        if not questions.exists():
            return Response({"error": f"No more {level} questions available."}, status=404)

        question = random.choice(questions)
        progress["seen_questions"].add(question.id)
        progress["last_question_id"] = question.id

        serializer = QuestionSerializer(question)
        return Response(serializer.data)

class SubmitAnswerView(APIView):
    def post(self, request):
        user_id = request.data.get("user_id", "anonymous")
        question_id = request.data.get("question_id")
        selected_option_id = request.data.get("selected_option_id")

        progress = user_progress.get(user_id)
        if not progress:
            return Response({"error": "Start test first."}, status=400)

        # ✅ Safe question fetch
        try:
            question = Question.objects.get(id=question_id)
        except Question.DoesNotExist:
            return Response({"error": "Question not found"}, status=404)

        # ✅ Safe option fetch
        try:
            selected_option = question.options.get(id=selected_option_id)
        except Option.DoesNotExist:
            return Response({"error": "Selected option not found"}, status=404)

        selected_correct = selected_option.is_correct
        level = progress["current_level"]
        progress["history"].append((level, selected_correct))

        # Count tracking
        if level == "easy":
            progress["easy_count"] += 1
            if not selected_correct:
                progress["easy_wrong"] += 1
        elif level == "medium":
            progress["medium_count"] += 1
        elif level == "hard":
            progress["hard_count"] += 1

        # ✅ Update question stats
        if selected_correct:
            question.correct_count += 1
        else:
            question.wrong_count += 1
        question.save()

        # ✅ Save result
        try:
            user = User.objects.get(id=user_id)
            Result.objects.create(user=user, question=question, is_correct=selected_correct)
        except User.DoesNotExist:
            return Response({"error": "User not found"}, status=404)

        # ✅ Determine next level
        next_level = determine_next_level(progress, selected_correct)
        progress["current_level"] = next_level

        if next_level == "PASS":
            progress["status"] = "PASS"
            return Response({"finished": True, "status": "PASS"})
        elif next_level == "FAIL":
            progress["status"] = "FAIL"
            return Response({"finished": True, "status": "FAIL"})

        return Response({
            "correct": selected_correct,
            "next_level": next_level
        })

class GetResultView(APIView):
    def get(self, request):
        user_id = request.query_params.get("user_id")

        if not user_id:
            return Response({"error": "User ID is required"}, status=400)

        try:
            user = User.objects.get(id=user_id)
            results = Result.objects.filter(user_id=user_id)
            total = results.count()
            correct = results.filter(is_correct=True).count()

            return Response({
                "username": user.username,  # ✅ Add this
                "total_questions": total,
                "correct_answers": correct,
                "wrong_answers": total - correct,
                "percentage": int((correct / total) * 100) if total else 0,
                "passed": correct >= (total * 0.6),
            })
        except User.DoesNotExist:
            return Response({"error": "User not found"}, status=404)
        except Exception as e:
            return Response({"error": str(e)}, status=500)

# Final decision logic
def determine_next_level(progress, last_correct):
    history = progress["history"]
    hard = progress["hard_count"]
    medium = progress["medium_count"]
    easy = progress["easy_count"]
    easy_wrong = progress["easy_wrong"]

    current = progress["current_level"]

    if current == "medium":
        if medium == 1:
            return "medium" if last_correct else "easy"
        elif medium == 2:
            return "hard" if last_correct else "easy"
        elif medium == 3:
            return "hard" if last_correct else "easy"
        elif medium == 4:
            return "hard" if last_correct else "medium"

    elif current == "easy":
        if easy == 1:
            return "medium" if last_correct else "easy"
        elif easy == 2:
            return "medium" if last_correct else "FAIL"  # 2 wrong → fail

    elif current == "hard":
        if hard == 1:
            return "hard" if last_correct else "medium"
        elif hard == 2:
            return "hard" if last_correct else "medium"
        elif hard == 3:
            return "hard" if last_correct else "medium"
        elif hard == 4:
            return "PASS" if last_correct else "medium"

    return "medium"

class EditQuestionView(RetrieveUpdateAPIView):
    queryset = Question.objects.all()
    serializer_class = AddQuestionSerializer
    lookup_field = 'id'  # So you can access /api/question/5/
