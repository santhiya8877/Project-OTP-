from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from .auth_views import Response
from ..serializers import UserProfileSerializer, UserSerializer
from django.contrib.auth.models import User


class EditProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def put(self, request):
        profile = request.user.userprofile
        serializer = UserProfileSerializer(profile, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Profile updated successfully"})
        return Response(serializer.errors, status=400)


class ViewProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        profile = user.userprofile

        response_data = {
            "username": user.username,
            "email": user.email,
            "first_name": profile.first_name,
            "last_name": profile.last_name,
            "mobile": profile.mobile,
            "gender": profile.gender,
            "dob": profile.dob,
            "image": profile.image.url if profile.image else None
        }
        return Response(response_data)
class AllUsersView(APIView):
    permission_classes = [IsAuthenticated]  # ✅ Protected view

    def get(self, request):
        users = User.objects.all()
        serializer = UserSerializer(users, many=True)
        return Response(serializer.data)
