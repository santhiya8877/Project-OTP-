from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import AllowAny
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from ..serializers import RegisterSerializer
from django.contrib.auth.models import User


class RegisterView(APIView):
    permission_classes = [AllowAny]  # ✅ Allow access without authentication

    def post(self, request):
        print("📥 Registration data:", request.data)
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            print("✅ User registered successfully")
            return Response({"message": "User registered successfully"}, status=201)
        
        print("❌ Registration errors:", serializer.errors)
        return Response(serializer.errors, status=400)




class LoginView(APIView):
    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")

        if not username or not password:
            return Response({"error": "Username and password required."}, status=400)

        # ✅ IMPORTANT: Pass request explicitly
        user = authenticate(request=request, username=username, password=password)

        if user is not None:
            refresh = RefreshToken.for_user(user)
            return Response({
                "access": str(refresh.access_token),
                "refresh": str(refresh),
                "user_id": user.id,
                "username": user.username,
                "email": user.email,
            })
        else:
            return Response({"error": "Invalid credentials"}, status=401)
