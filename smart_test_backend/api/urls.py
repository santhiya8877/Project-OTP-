from django.urls import path
from api.views import auth_views, user_views
from api.views.user_views import AllUsersView
from api.views import admin_views

from api.views.test_views import (
    AddQuestionView,
    StartTestView,
    NextQuestionView,
    SubmitAnswerView,
    GetResultView,
    SubjectListView,
    EditQuestionView,
)

urlpatterns = [
    path('register/', auth_views.RegisterView.as_view(), name='register'),

    path('login/', auth_views.LoginView.as_view(), name='login'),
    path('profile/', user_views.ViewProfileView.as_view(), name='view_profile'),
    path('edit-profile/', user_views.EditProfileView.as_view(), name='edit_profile'),
    path('add-question/', AddQuestionView.as_view(), name='add-question'),
    path('start-test/', StartTestView.as_view(), name='start-test'),
    path('get-question/', NextQuestionView.as_view(), name='get-question'),
    path('submit-answer/', SubmitAnswerView.as_view(), name='submit-answer'),
    path('result/', GetResultView.as_view(), name='result'),
    path('subjects/', SubjectListView.as_view(), name='subject-list'),
    path('question/<int:id>/', EditQuestionView.as_view(), name='edit-question'),
   path('all-users/', user_views.AllUsersView.as_view(), name='all-users'),
    path('admin/questions/', admin_views.ManageQuestionsView.as_view(), name='manage-questions'),
    path('admin/questions/<int:qid>/', admin_views.QuestionDetailView.as_view(), name='question-detail'),
    path('admin/questions/flagged/', admin_views.FlaggedQuestionsView.as_view(), name='question-flagged'),
    path('admin/subjects/', admin_views.SubjectListAdminView.as_view(), name='admin-subjects'),
]
