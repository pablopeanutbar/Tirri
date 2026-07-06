import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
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

import ScrollToTop from "../components/layout/ScrollToTop/ScrollToTop";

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

// Framer Motion Page Transition Wrapper
const pageVariants = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -15, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }
};

function PageWrapper({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="w-full flex-1"
    >
      {children}
    </motion.div>
  );
}

// Separate component containing the Routes inside the Router context
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          {/* Public Routes */}
          <Route path="/" element={<PageWrapper><Landing /></PageWrapper>} />
          <Route
            path="/login"
            element={
              <PublicRoute>
                <PageWrapper><Login /></PageWrapper>
              </PublicRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <PublicRoute>
                <PageWrapper><Signup /></PageWrapper>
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
      </AnimatePresence>
    </>
  );
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

export default AppRoutes;