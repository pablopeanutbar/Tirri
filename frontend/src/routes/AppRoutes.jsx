import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../hooks";

// Public Pages
import Landing from "../pages/public/Landing";
import Login from "../pages/public/Login";
import Signup from "../pages/public/Signup";

// HR Pages
import HRDashboard from "../pages/hr/Dashboard";
import HREmployees from "../pages/hr/Employees";
import HRProjects from "../pages/hr/Projects";
import HRTasks from "../pages/hr/Tasks";
import HRReports from "../pages/hr/Reports";
import HRProfile from "../pages/hr/Profile";

// Employee Pages
import EmployeeDashboard from "../pages/employee/Dashboard";
import EmployeeProjects from "../pages/employee/Projects";
import EmployeeTasks from "../pages/employee/Tasks";
import EmployeeProfile from "../pages/employee/Profile";

// Protection Wrapper for Authenticated routes
function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={user.role === "hr" ? "/hr/dashboard" : "/employee/dashboard"} replace />;
  }

  return children;
}

// Redirects already logged in users away from login page
function PublicRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  if (user) {
    return <Navigate to={user.role === "hr" ? "/hr/dashboard" : "/employee/dashboard"} replace />;
  }

  return children;
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <PublicRoute>
              <Signup />
            </PublicRoute>
          }
        />

        {/* HR Dashboard Routes */}
        <Route
          path="/hr/dashboard"
          element={
            <ProtectedRoute allowedRoles={["hr"]}>
              <HRDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/employees"
          element={
            <ProtectedRoute allowedRoles={["hr"]}>
              <HREmployees />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/projects"
          element={
            <ProtectedRoute allowedRoles={["hr"]}>
              <HRProjects />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/tasks"
          element={
            <ProtectedRoute allowedRoles={["hr"]}>
              <HRTasks />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/reports"
          element={
            <ProtectedRoute allowedRoles={["hr"]}>
              <HRReports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/profile"
          element={
            <ProtectedRoute allowedRoles={["hr"]}>
              <HRProfile />
            </ProtectedRoute>
          }
        />

        {/* Employee Dashboard Routes */}
        <Route
          path="/employee/dashboard"
          element={
            <ProtectedRoute allowedRoles={["employee"]}>
              <EmployeeDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/projects"
          element={
            <ProtectedRoute allowedRoles={["employee"]}>
              <EmployeeProjects />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/tasks"
          element={
            <ProtectedRoute allowedRoles={["employee"]}>
              <EmployeeTasks />
            </ProtectedRoute>
          }
        />
        <Route
          path="/employee/profile"
          element={
            <ProtectedRoute allowedRoles={["employee"]}>
              <EmployeeProfile />
            </ProtectedRoute>
          }
        />

        {/* Catch all / fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;