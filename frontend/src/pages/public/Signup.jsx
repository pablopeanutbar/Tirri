import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Input from "../../components/ui/Input";
import { useAuth } from "../../hooks";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [designation, setDesignation] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !designation || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const res = signup(name, email, designation, password);
    if (res.success) {
      navigate("/employee/dashboard");
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">

      {/* Left Side — Branded Panel */}

      <div className="hidden bg-blue-600 p-16 text-white lg:flex lg:flex-col lg:justify-center">

        <h1 className="text-5xl font-bold">
          Get Started
        </h1>

        <p className="mt-6 text-xl text-blue-100">
          Join TaskPilot and start managing
          your tasks efficiently.
        </p>

        <div className="mt-12 space-y-6">

          <div>🚀 Smart Project Management</div>

          <div>👥 Team Collaboration</div>

          <div>✅ Task Tracking</div>

          <div>📊 Progress Analytics</div>

        </div>

      </div>

      {/* Right Side — Signup Form */}

      <div className="flex items-center justify-center bg-gray-50 px-4 py-8">

        <div className="w-full max-w-md rounded-2xl bg-white p-10 shadow-lg">

          <h2 className="text-3xl font-bold">
            Sign Up
          </h2>

          <p className="mt-2 text-gray-500">
            Create your TaskPilot account
          </p>

          {error && (
            <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600 border border-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">

            <div>
              <Input
                label="Full Name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <Input
                label="Designation"
                type="text"
                placeholder="e.g. Software Engineer"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
              />
            </div>

            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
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

            <div className="relative">
              <Input
                label="Confirm Password"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 bottom-3.5 text-gray-500 hover:text-gray-700 cursor-pointer"
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 p-3 text-white font-medium hover:bg-blue-700 transition"
            >
              Create Account
            </button>

          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-medium hover:underline"
            >
              Login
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

export default Signup;
