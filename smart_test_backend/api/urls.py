from django.urls import path
from api.views import auth_views, user_views

urlpatterns = [
    path('register/', auth_views.RegisterView.as_view(), name='register'),

    path('login/', auth_views.LoginView.as_view(), name='login'),
    path('profile/', user_views.ViewProfileView.as_view(), name='view_profile'),
    path('edit-profile/', user_views.EditProfileView.as_view(), name='edit_profile'),
]
