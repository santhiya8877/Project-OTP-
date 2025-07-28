import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


import HomePage from "./pages/Home/HomePage";
import RegisterPage from "./pages/Auth/RegisterPage";
import LoginPage from "./pages/Auth/LoginPage";
import ForgotPassword from "./pages/Auth/Forgotpassword";
import EditProfile from "./pages/Profile/EditProfile";
import ViewProfile from "./pages/Profile/ViewProfile";
import TestPage from './pages/Test/TestPage';
import ResultPage from './pages/Result/ResultPage';
import AddQuestionPage from './pages/Admin/AddQuestionPage';
import EditQuestionPage from './pages/Admin/EditQuestionPage';
import SubjectsPage from './pages/Subject/SubjectsPage';

import './index.css'; 


{/*import DashboardHome from "./pages/UserDashboard/DashboardHome";
import TestPage from "./pages/Test/TestPage";
import ResultPage from "./pages/Result/ResultPage";


import AdminLogin from "./pages/Admin/AdminLogin";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import ManageQuestions from "./pages/Admin/ManageQuestions";
import ManageUsers from "./pages/Admin/ManageUsers";
import ViewQuestionAnalytics from "./pages/Admin/ViewQuestionAnalytics";
import UpdateStatus from "./pages/Admin/UpdateStatus";*/}

export default function App() {
  return (
    <Router>
      <Routes>

       
        <Route path="/" element={<HomePage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

       
       {/* <Route path="/dashboard" element={<DashboardHome />} />*/}
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route path="/view-profile" element={<ViewProfile />} />
        {/*<Route path="/tests" element={<TestPage />} />*/}
        {/*<Route path="/results" element={<ResultPage />} />*/}

       
         {/*<Route path="/admin/login" element={<AdminLogin />} />*/}
        {/* <Route path="/admin/dashboard" element={<AdminDashboard />} />*/}
        {/* <Route path="/admin/questions" element={<ManageQuestions />} />*/}
        {/* <Route path="/admin/users" element={<ManageUsers />} />*/}
        {/* <Route path="/admin/analytics" element={<ViewQuestionAnalytics />} />*/}
        {/* <Route path="/admin/update-status" element={<UpdateStatus />} />*/}
         <Route path="/subjects" element={<SubjectsPage />} />
        <Route path="/test/:subjectId" element={<TestPage />} />
        <Route path="/result" element={<ResultPage />} />
        <Route path="/admin/add-question" element={<AddQuestionPage />} />
        <Route path="/admin/edit-question/:id" element={<EditQuestionPage />} />
        
      </Routes>
    </Router>
  );
}