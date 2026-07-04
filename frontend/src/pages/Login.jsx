import { Link } from "react-router-dom";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Login() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
        e.preventDefault();

        if (!email || !password) {
            alert("Please fill in all fields.");
            return;
        }

        console.log({
            email,
            password,
        });
    };
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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

      <div className="flex items-center justify-center bg-gray-50">

        <div className="w-full max-w-md rounded-2xl bg-white p-10 shadow-lg">

          <h2 className="text-3xl font-bold">
            Login
          </h2>

          <p className="mt-2 text-gray-500">
            Welcome back to TaskPilot
          </p>

          <form  onSubmit={handleSubmit} className="mt-8 space-y-6">

            <div>

              <label>Email</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="mt-2 w-full rounded-lg border p-3"
              />

            </div>

            <div className="relative">
    <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full rounded-lg border p-3 pr-12"
    />

    <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
    >
        {showPassword ? <FaEyeSlash /> : <FaEye />}
    </button>
</div>

            <button
              className="w-full rounded-lg bg-blue-600 p-3 text-white hover:bg-blue-700"
            >
              Login
            </button>

          </form>

          <Link
            to="/"
            className="mt-6 block text-center text-blue-600"
          >
            ← Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default Login;