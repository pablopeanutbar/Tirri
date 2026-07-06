import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FiBriefcase, FiUsers, FiCheckSquare, FiTrendingUp } from "react-icons/fi";
import { motion } from "framer-motion";
import Input from "../../components/ui/Input";
import { useAuth } from "../../hooks";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [companyId, setCompanyId] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password || !companyId) {
      setError("Please fill in all fields.");
      return;
    }

    const res = login(email, password, companyId);
    if (res.success) {
      if (res.user.role === "hr") {
        navigate("/hr/dashboard");
      } else {
        navigate("/employee/dashboard");
      }
    } else {
      setError(res.message);
    }
  };

  const fillCredentials = (role) => {
    if (role === "hr") {
      setEmail("hr@tirri.com");
      setPassword("password123");
      setCompanyId("TIRRI");
    } else {
      setEmail("employee@tirri.com");
      setPassword("password123");
      setCompanyId("TIRRI");
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">

      {/* Left Side */}
      <div className="relative hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-16 text-white lg:flex lg:flex-col lg:items-center lg:justify-center overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-white/5 blur-[80px] translate-x-20 -translate-y-20"></div>
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-blue-500/10 blur-[100px] -translate-x-20 translate-y-20"></div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-md space-y-8"
        >
          <motion.div variants={itemVariants} className="space-y-4">
            <h1 className="text-5xl font-extrabold tracking-tight leading-tight">
              Welcome Back
            </h1>
            <p className="text-lg text-blue-100/90 leading-relaxed font-medium">
              Manage projects, assign tasks, and collaborate effortlessly.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-12 space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-md border border-white/10 group-hover:scale-110 transition duration-300">
                <FiBriefcase size={20} />
              </div>
              <div className="font-semibold text-base tracking-wide text-slate-100">Smart Project Management</div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-md border border-white/10 group-hover:scale-110 transition duration-300">
                <FiUsers size={20} />
              </div>
              <div className="font-semibold text-base tracking-wide text-slate-100">Employee Tracking</div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-md border border-white/10 group-hover:scale-110 transition duration-300">
                <FiCheckSquare size={20} />
              </div>
              <div className="font-semibold text-base tracking-wide text-slate-100">Task Assignment</div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-md border border-white/10 group-hover:scale-110 transition duration-300">
                <FiTrendingUp size={20} />
              </div>
              <div className="font-semibold text-base tracking-wide text-slate-100">Progress Analytics</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Right Side */}

      <div className="flex items-center justify-center bg-gray-50 px-4">

        <div className="w-full max-w-md rounded-2xl bg-white p-10 shadow-lg">

          <h2 className="text-3xl font-bold">
            Login
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Sign in to your company workspace
          </p>
          
          <p className="mt-1 text-xs text-slate-400">
            HR: Use your signup credentials. Employees: Use credentials provided by your HR.
          </p>

          {error && (
            <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600 border border-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">

            <div>
              <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 bottom-3.5 text-gray-500 hover:text-gray-700 cursor-pointer"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <div>
              <Input
                label="Company ID"
                type="text"
                placeholder="Enter your company ID"
                value={companyId}
                onChange={(e) => setCompanyId(e.target.value.toUpperCase())}
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 p-3 text-white font-medium hover:bg-blue-700 transition"
            >
              Login
            </button>

          </form>

          {/* Quick Login Helper */}
          <div className="mt-8 rounded-xl border border-gray-100 bg-gray-50 p-4">
            <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Quick Login / Demo Credentials
            </h4>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => fillCredentials("hr")}
                className="flex-1 rounded-lg bg-white border border-gray-200 py-1.5 px-3 text-xs font-medium text-gray-700 hover:bg-gray-50 transition cursor-pointer"
              >
                HR Manager
              </button>
              <button
                onClick={() => fillCredentials("employee")}
                className="flex-1 rounded-lg bg-white border border-gray-200 py-1.5 px-3 text-xs font-medium text-gray-700 hover:bg-gray-50 transition cursor-pointer"
              >
                Employee
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-gray-500">
            Want to create a workspace?{" "}
            <Link
              to="/signup"
              className="text-blue-600 font-medium hover:underline"
            >
              Register your company
            </Link>
          </p>

          <Link
            to="/"
            className="mt-4 block text-center text-blue-600 text-sm font-medium hover:underline"
          >
            ← Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;