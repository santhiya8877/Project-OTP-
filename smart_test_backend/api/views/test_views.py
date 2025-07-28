from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from api.models import Question, Subject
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

        question = Question.objects.get(id=question_id)
        selected_correct = question.options.get(id=selected_option_id).is_correct

        level = progress["current_level"]
        progress["history"].append((level, selected_correct))

        # Track counts
        if level == "easy":
            progress["easy_count"] += 1
            if not selected_correct:
                progress["easy_wrong"] += 1
        elif level == "medium":
            progress["medium_count"] += 1
        elif level == "hard":
            progress["hard_count"] += 1

        # Check for PASS
        if progress["hard_count"] == 4 and selected_correct and level == "hard":
            progress["status"] = "PASS"
            return Response({"finished": True, "status": "PASS"})

        # Check for FAIL
        if level == "easy" and not selected_correct and progress["easy_wrong"] >= 2:
            progress["status"] = "FAIL"
            return Response({"finished": True, "status": "FAIL"})

        # Decide next level
        next_level = determine_next_level(progress, selected_correct)
        progress["current_level"] = next_level

        return Response({"correct": selected_correct, "next_level": next_level})

class GetResultView(APIView):
    def get(self, request):
        user_id = request.query_params.get("user_id", "anonymous")
        progress = user_progress.get(user_id, {})

        correct = sum(1 for _, c in progress.get("history", []) if c)
        total = len(progress.get("history", []))

        return Response({
            "total_questions": total,
            "correct_answers": correct,
            "wrong_answers": total - correct,
            "percentage": int((correct / total) * 100) if total else 0,
            "passed": progress.get("status") == "PASS"
        })

# Final decision logic
def determine_next_level(progress, correct):
    level = progress["current_level"]
    easy_wrong = progress["easy_wrong"]
    hard = progress["hard_count"]

    if level == "medium":
        return "medium" if correct else "easy"
    if level == "easy":
        if correct:
            return "medium"
        return "FAIL" if easy_wrong >= 2 else "easy"
    if level == "hard":
        return "hard" if correct else "medium"

    return "medium"  # default
class EditQuestionView(RetrieveUpdateAPIView):
    queryset = Question.objects.all()
    serializer_class = AddQuestionSerializer
    lookup_field = 'id'  # So you can access /api/question/5/
