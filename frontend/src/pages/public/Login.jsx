import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { motion } from "framer-motion";
import MainLayout from "../../layouts/MainLayout";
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
    <MainLayout>
      <div className="flex min-h-[80vh] items-center justify-center px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[420px] rounded-2xl p-8"
          style={{
            background: "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)",
            backdropFilter: "blur(24px) saturate(180%)",
            WebkitBackdropFilter: "blur(24px) saturate(180%)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.15), 0 12px 40px 0 rgba(0, 0, 0, 0.5)",
          }}
        >
          {/* Form Header */}
          <div className="text-center mb-8">
            
            <h2 className="text-2xl font-bold tracking-tight text-white mb-2">
              Workspace Login
            </h2>
            <p className="text-xs" style={{ color: "#A1A1AA" }}>
              Access your synchronized enterprise workspace.
            </p>
          </div>

          {error && (
            <div
              className="mb-6 rounded p-3.5 text-xs border"
              style={{
                color: "#ef4444",
                background: "rgba(239, 68, 68, 0.05)",
                borderColor: "rgba(239, 68, 68, 0.2)",
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="font-mono-label" style={{ color: "#71717A", fontSize: "10px" }}>
                EMAIL ADDRESS
              </label>
              <input
                type="email"
                placeholder="developer@workspace.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2.5 bg-black/25 border border-white/5 backdrop-blur-xs rounded text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-400/50 transition-colors"
              />
            </div>

            {/* Password Field */}
            <div className="space-y-1.5 relative">
              <label className="font-mono-label" style={{ color: "#71717A", fontSize: "10px" }}>
                PASSWORD
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-4 pr-10 py-2.5 bg-black/25 border border-white/5 backdrop-blur-xs rounded text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-400/50 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer transition-colors"
                  style={{ color: "#71717A" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#71717A")}
                >
                  {showPassword ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                </button>
              </div>
            </div>

            {/* Company ID Field */}
            <div className="space-y-1.5">
              <label className="font-mono-label" style={{ color: "#71717A", fontSize: "10px" }}>
                WORKSPACE ID
              </label>
              <input
                type="text"
                placeholder="ENTER COMPANY ID(E.G. TIRRI)"
                value={companyId}
                onChange={(e) => setCompanyId(e.target.value.toUpperCase())}
                required
                className="w-full px-4 py-2.5 bg-black/25 border border-white/5 backdrop-blur-xs rounded text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-400/50 transition-colors font-mono tracking-wider"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 text-sm font-semibold transition-all duration-200 hover:opacity-90 cursor-pointer"
              style={{
                background: "#FFFFFF",
                color: "#0A0A0C",
                borderRadius: "8px",
              }}
            >
              Login
            </button>
          </form>

          {/* Quick Demo Helper */}
          <div
            className="mt-8 p-4 border"
            style={{
              background: "rgba(10, 10, 12, 0.3)",
              borderColor: "rgba(255, 255, 255, 0.04)",
              borderRadius: "12px",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
          >
            <h4 className="font-mono-label text-center mb-3" style={{ color: "#71717A", fontSize: "10px" }}>
              DEVELOPER DEMO CREDENTIALS
            </h4>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => fillCredentials("hr")}
                className="flex-1 py-1.5 px-3 text-xs font-semibold tracking-tight transition-all duration-200 cursor-pointer"
                style={{
                  color: "#A1A1AA",
                  background: "transparent",
                  border: "1px solid #27272A",
                  borderRadius: "8px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#FFFFFF";
                  e.currentTarget.style.borderColor = "#3f3f46";
                  e.currentTarget.style.background = "#18181B";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#A1A1AA";
                  e.currentTarget.style.borderColor = "#27272A";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                HR Lead
              </button>
              <button
                type="button"
                onClick={() => fillCredentials("employee")}
                className="flex-1 py-1.5 px-3 text-xs font-semibold tracking-tight transition-all duration-200 cursor-pointer"
                style={{
                  color: "#A1A1AA",
                  background: "transparent",
                  border: "1px solid #27272A",
                  borderRadius: "8px",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#FFFFFF";
                  e.currentTarget.style.borderColor = "#3f3f46";
                  e.currentTarget.style.background = "#18181B";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#A1A1AA";
                  e.currentTarget.style.borderColor = "#27272A";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                Engineer
              </button>
            </div>
          </div>

          {/* Links */}
          <div className="mt-8 space-y-3 text-center text-xs">
            <p style={{ color: "#A1A1AA" }}>
              New team?{" "}
              <Link
                to="/signup"
                className="font-semibold transition-colors duration-200"
                style={{ color: "#FFFFFF" }}
                onMouseEnter={(e) => (e.target.style.color = "#A1A1AA")}
                onMouseLeave={(e) => (e.target.style.color = "#FFFFFF")}
              >
                Register workspace
              </Link>
            </p>
            <Link
              to="/"
              className="block font-mono-label"
              style={{ color: "#71717A", fontSize: "10px" }}
              onMouseEnter={(e) => (e.target.style.color = "#FFFFFF")}
              onMouseLeave={(e) => (e.target.style.color = "#71717A")}
            >
              ← RETURN TO INTERFACE
            </Link>
          </div>
        </motion.div>
      </div>
    </MainLayout>
  );
}

export default Login;