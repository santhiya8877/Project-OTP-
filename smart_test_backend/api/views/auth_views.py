from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from ..serializers import RegisterSerializer

class RegisterView(APIView):
    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "User registered successfully"}, status=201)
        return Response(serializer.errors, status=400)



class LoginView(APIView):
    def post(self, request):
        email = request.data.get("username")
        password = request.data.get("password")
        try:
            user = User.objects.get(username=username)
            user_auth = authenticate(username=user.username, password=password)
            if user_auth:
                refresh = RefreshToken.for_user(user_auth)
                return Response({
                    "access": str(refresh.access_token),
                    "refresh": str(refresh),
                    "user_id": user_auth.id,
                    "username": user_auth.username,
                    "email": user_auth.email,
                })
            else:
                return Response({"error": "Invalid credentials"}, status=400)
        except User.DoesNotExist:
            return Response({"error": "Invalid credentials"}, status=400)