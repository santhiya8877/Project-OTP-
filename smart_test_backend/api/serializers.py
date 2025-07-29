from rest_framework import serializers
from django.contrib.auth.models import User
from .models import UserProfile
from api.models import Question, Subject,Option # ✅ CORRECT

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def create(self, validated_data):
        username = validated_data.get('username')
        email = validated_data.get('email')
        password = validated_data.get('password')

        user = User.objects.create_user(username=username, email=email, password=password)
        UserProfile.objects.create(user=user)  # ✅ Also create empty profile
        return user




class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProfile
        fields = ['first_name', 'last_name', 'mobile', 'gender', 'dob', 'image']


class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProfile
        fields = ['first_name', 'last_name', 'mobile', 'gender', 'dob', 'image']

class UserSerializer(serializers.ModelSerializer):
    profile = UserProfileSerializer(source='userprofile', read_only=True)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'profile']

class OptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Option
        fields = ['id', 'text', 'is_correct']
class SubjectSerializer(serializers.ModelSerializer):
    class Meta:
        model = Subject
        fields = ['id', 'name']

# serializers.py
class QuestionSerializer(serializers.ModelSerializer):
    subject = SubjectSerializer(read_only=True)  # ✅ show full subject object (e.g. name)
    options = OptionSerializer(many=True, read_only=True)

    class Meta:
        model = Question
        fields = [
            'id',
            'question_text',
            'difficulty',
            'correct_count',
            'wrong_count',
            'subject',     # ✅ subject name
            'options'      # ✅ options
        ]


class AddOptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Option
        fields = ['text', 'is_correct']

class AddQuestionSerializer(serializers.ModelSerializer):
    options = AddOptionSerializer(many=True)

    class Meta:
        model = Question
        fields = ['subject', 'question_text', 'difficulty', 'correct_count', 'wrong_count', 'options']


    def create(self, validated_data):
        options_data = validated_data.pop('options')
        question = Question.objects.create(**validated_data)
        for opt in options_data:
            Option.objects.create(question=question, **opt)
        return question


