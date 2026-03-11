// import axios from "axios";
import { Routes, Route, BrowserRouter, Link } from "react-router-dom";
import { HomePage } from "./pages/home/HomePage";
import "./App.css";
import { SignInPage } from "./pages/signin/SignInPage.jsx";
import { OnBoardingPage } from "./pages/onboarding/OnBoardingPage.jsx";
import { ForgotPasswordPage } from "./pages/signin/ForgotPasswordPage.jsx";
import { ResetPasswordPage } from "./pages/signin/ResetPasswordPage.jsx";
import { EditJobseekerProfilePage } from "./pages/jobseeker-profile/EditJobseekerProfilePage.jsx";
import { EditExperiencePage } from "./pages/jobseeker-profile/EditExperiencePage.jsx";
import { JobseekerProfilePage } from "./pages/jobseeker-profile/JobseekerProfilePage.jsx";
import { EmployerDashboardPage } from "./pages/employer-dashboard/EmployerDashboardPage.jsx";
import { ProtectedRoute } from "./components/ProtectedRoute.jsx";
import { PublicRoute } from "./components/PublicRoute.jsx";
import { Header } from "./components/Header.jsx";

function App() {

    return (
        <BrowserRouter>
            <Header />
            <Routes>
                {/* Public routes */}
                <Route path="/" element={<PublicRoute><HomePage /></PublicRoute>} />
                <Route path="/sign-in" element={<PublicRoute><SignInPage /></PublicRoute>} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />

                {/* Protected routes */}
                <Route path="/onboarding" element={<ProtectedRoute><OnBoardingPage /></ProtectedRoute>} />
                <Route path="/edit-jobseeker-profile" element={<ProtectedRoute><EditJobseekerProfilePage /></ProtectedRoute>} />
                <Route path="/edit-experience" element={<ProtectedRoute><EditExperiencePage /></ProtectedRoute>} />
                <Route path="/jobseeker-profile" element={<ProtectedRoute><JobseekerProfilePage /></ProtectedRoute>} />
                <Route path="/employer-dashboard" element={<ProtectedRoute><EmployerDashboardPage /></ProtectedRoute>} />
                <Route path="/jobs" element={<ProtectedRoute><FilterJobs /></ProtectedRoute>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
