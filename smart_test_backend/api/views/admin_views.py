from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAdminUser
from api.models import Question, Option
from api.serializers import QuestionSerializer, AddQuestionSerializer
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from api.models import Subject
from api.serializers import SubjectSerializer 
from django.db.models import F, Q

class ManageQuestionsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        qs = Question.objects.all().select_related('subject')
        search = request.query_params.get('search')
        subject_id = request.query_params.get('subject')
        if search:
            qs = qs.filter(question_text__icontains=search)
        if subject_id:
            qs = qs.filter(subject_id=subject_id)
        serializer = QuestionSerializer(qs, many=True)
        return Response(serializer.data)


class QuestionDetailView(APIView):
    permission_classes = [IsAdminUser]

    def put(self, request, qid):
        q = Question.objects.get(id=qid)
        serializer = AddQuestionSerializer(q, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, qid):
        Question.objects.filter(id=qid).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

class FlaggedQuestionsView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        flagged = Question.objects.filter(wrong_count__gt=models.F('correct_count') + 10)

        serializer = QuestionSerializer(flagged, many=True)
        return Response(serializer.data)
class SubjectListAdminView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        subjects = Subject.objects.all()
        serializer = SubjectSerializer(subjects, many=True)
        return Response(serializer.data)
