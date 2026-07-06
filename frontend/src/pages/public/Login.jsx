import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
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

      <div className="hidden bg-blue-600 p-16 text-white lg:flex lg:flex-col lg:justify-center">

        <h1 className="text-5xl font-bold">
          Welcome Back
        </h1>

        <p className="mt-6 text-xl text-blue-100">
          Manage projects, assign tasks,
          and collaborate effortlessly.
        </p>

        <div className="mt-12 space-y-6">

          <div>🚀 Smart Project Management</div>

          <div>👥 Employee Tracking</div>

          <div>✅ Task Assignment</div>

          <div>📊 Progress Analytics</div>

        </div>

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