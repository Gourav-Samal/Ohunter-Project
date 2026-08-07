import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import CursorGlow from "./components/CursorGlow";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import EmployerLayout from "./employer/layouts/EmployerLayout";
import Dashboard from "./employer/pages/Dashboard";
import PostJob from "./employer/pages/PostJob";
import MyJobs from "./employer/pages/MyJobs";
import Applicants from "./employer/pages/Applicants";
import AdminPanel from "./pages/AdminPanel";
import JobDetailPage from "./pages/JobDetailPage";
import JobListPage from "./pages/JobListPage";
import HunterIntroPage from "./pages/HunterIntroPage";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import MyApplicationsPage from "./pages/MyApplicationsPage";
import RegisterPage from "./pages/RegisterPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import ProfilePage from "./profile/pages/ProfilePage";
import EditProfilePage from "./profile/pages/EditProfilePage";
import PublicProfilePage from "./public-profile/pages/PublicProfilePage";
import MyConnectionsPage from "./public-profile/pages/connections/MyConnectionsPage";
import PendingRequestsPage from "./public-profile/pages/connections/PendingRequestsPage";
import SentRequestsPage from "./public-profile/pages/connections/SentRequestsPage";
import BlockedUsersPage from "./public-profile/pages/connections/BlockedUsersPage";
import MyNetworkPage from "./pages/network/MyNetworkPage";
import NotificationsPage from "./notifications/pages/NotificationsPage";

function AppLayout() {
  const location = useLocation();
  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/forgot-password" ||
    location.pathname === "/reset-password";

  return (
    <div className="page">
      <CursorGlow />
      {!hideNavbar ? <Navbar /> : null}
      <div key={location.pathname} className="page-transition">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/hunter" element={<HunterIntroPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/jobs" element={<JobListPage />} />
          <Route path="/jobs/:id" element={<JobDetailPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/public/profile/:userId"element={<PublicProfilePage />}/>
          <Route
            path="/profile"
            element={
              <ProtectedRoute
                roles={[
                  "STUDENT_FRESHER",
                  "STUDENT_EXPERIENCED",
                  "EMPLOYER",
                ]}
              >
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile/edit"
            element={
              <ProtectedRoute
                roles={[
                  "STUDENT_FRESHER",
                  "STUDENT_EXPERIENCED",
                  "EMPLOYER",
                ]}
              >
                <EditProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/connections"
            element={
              <ProtectedRoute
                roles={[
                  "STUDENT_FRESHER",
                  "STUDENT_EXPERIENCED",
                  "EMPLOYER",
                ]}
              >
                <MyNetworkPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/connections/pending"
            element={
              <ProtectedRoute
                roles={[
                  "STUDENT_FRESHER",
                  "STUDENT_EXPERIENCED",
                  "EMPLOYER",
                ]}
              >
                <PendingRequestsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/connections/sent"
            element={
              <ProtectedRoute
                roles={[
                  "STUDENT_FRESHER",
                  "STUDENT_EXPERIENCED",
                  "EMPLOYER",
                ]}
              >
                <SentRequestsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/connections/blocked"
            element={
              <ProtectedRoute
                roles={[
                  "STUDENT_FRESHER",
                  "STUDENT_EXPERIENCED",
                  "EMPLOYER",
                ]}
              >
                <BlockedUsersPage />
              </ProtectedRoute>
            }
          />
          <Route
              path="/my-network"
              element={
                <ProtectedRoute
                  roles={[
                    "STUDENT_FRESHER",
                    "STUDENT_EXPERIENCED",
                    "EMPLOYER",
                  ]}
                >
                  <MyConnectionsPage />
                </ProtectedRoute>
              }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute requiredRole="ADMIN" redirectToLoginOnUnauthorized>
                <AdminPanel />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-applications"
            element={
              <ProtectedRoute roles={["STUDENT_FRESHER", "STUDENT_EXPERIENCED"]}>
                <MyApplicationsPage />
              </ProtectedRoute>
            } 
          />
          <Route
             path="/employer"
             element={
                <ProtectedRoute requiredRole="EMPLOYER">
                 <EmployerLayout />
                </ProtectedRoute>
             }
             >
            <Route
            index
            element={<Navigate to="dashboard" replace />}
            />

            <Route
              path="dashboard"
              element={<Dashboard />}
            />

            <Route
              path="post-job"
              element={<PostJob />}
            />

            <Route
              path="my-jobs"
              element={<MyJobs />}
            />

            <Route
              path="jobs/:jobId/applicants"
              element={<Applicants />}
            />

            <Route
              path="jobs"
              element={<Navigate to="/employer/my-jobs" replace />}
            />
          </Route>
          <Route path="/applications" element={<Navigate to="/my-applications" replace />} />
          <Route path="/jobs/new" element={<Navigate to="/employer/post-job" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </AuthProvider>
  );
}
