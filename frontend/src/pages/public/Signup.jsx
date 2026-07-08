import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaEye, FaEyeSlash, FaCopy, FaCheck } from "react-icons/fa";
import { motion } from "framer-motion";
import MainLayout from "../../layouts/MainLayout";
import { useAuth } from "../../hooks";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [companyId, setCompanyId] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [successModal, setSuccessModal] = useState(false);
  const [createdCompanyId, setCreatedCompanyId] = useState("");
  const [copied, setCopied] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !companyName || !companyId || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (companyId.length < 3) {
      setError("Company ID must be at least 3 characters.");
      return;
    }

    if (/\s/.test(companyId)) {
      setError("Company ID cannot contain spaces.");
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

    const res = await signup(name, email, companyName, companyId, password);
    if (res.success) {
      setCreatedCompanyId(res.companyId);
      setSuccessModal(true);
    } else {
      setError(res.message);
    }
  };

  const handleCopyCompanyId = () => {
    navigator.clipboard.writeText(createdCompanyId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleContinue = () => {
    setSuccessModal(false);
    navigate("/hr/dashboard");
  };

  return (
    <MainLayout>
      <div className="flex min-h-[85vh] items-center justify-center px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[500px] rounded-2xl p-8"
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
              Create Workspace
            </h2>
            <p className="text-xs" style={{ color: "#A1A1AA" }}>
              Setup your company workspace on tiRRi.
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

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* HR Name and Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-mono-label" style={{ color: "#71717A", fontSize: "10px" }}>
                  HR MANAGER NAME
                </label>
                <input
                  type="text"
                  placeholder="ENTER YOUR NAME"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 bg-black/25 border border-white/5 backdrop-blur-xs rounded text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-400/50 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono-label" style={{ color: "#71717A", fontSize: "10px" }}>
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  placeholder="ENTER EMAIL"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 bg-black/25 border border-white/5 backdrop-blur-xs rounded text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-400/50 transition-colors"
                />
              </div>
            </div>

            {/* Company Name and ID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-mono-label" style={{ color: "#71717A", fontSize: "10px" }}>
                  COMPANY NAME
                </label>
                <input
                  type="text"
                  placeholder="ENTER COMPANY NAME"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 bg-black/25 border border-white/5 backdrop-blur-xs rounded text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-400/50 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono-label" style={{ color: "#71717A", fontSize: "10px" }}>
                  COMPANY ID
                </label>
                <input
                  type="text"
                  placeholder="ENTER COMPANY ID"
                  value={companyId}
                  onChange={(e) => setCompanyId(e.target.value.toUpperCase())}
                  required
                  className="w-full px-4 py-2.5 bg-black/25 border border-white/5 backdrop-blur-xs rounded text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-400/50 transition-colors font-mono tracking-wider"
                />
              </div>
            </div>

            {/* Password and Confirm Password */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 relative">
                <label className="font-mono-label" style={{ color: "#71717A", fontSize: "10px" }}>
                  ENTER PASSWORD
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
                  >
                    {showPassword ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5 relative">
                <label className="font-mono-label" style={{ color: "#71717A", fontSize: "10px" }}>
                  CONFIRM PASSWORD
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    className="w-full pl-4 pr-10 py-2.5 bg-black/25 border border-white/5 backdrop-blur-xs rounded text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-zinc-400/50 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer transition-colors"
                    style={{ color: "#71717A" }}
                  >
                    {showConfirmPassword ? <FaEyeSlash size={14} /> : <FaEye size={14} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 text-sm font-semibold transition-all duration-200 hover:opacity-90 cursor-pointer mt-4"
              style={{
                background: "#FFFFFF",
                color: "#0A0A0C",
                borderRadius: "8px",
              }}
            >
              Initialize Workspace
            </button>
          </form>

          {/* Links */}
          <div className="mt-8 space-y-3 text-center text-xs">
            <p style={{ color: "#A1A1AA" }}>
              Already registered?{" "}
              <Link
                to="/login"
                className="font-semibold transition-colors duration-200"
                style={{ color: "#FFFFFF" }}
                onMouseEnter={(e) => (e.target.style.color = "#A1A1AA")}
                onMouseLeave={(e) => (e.target.style.color = "#FFFFFF")}
              >
                Login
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

      {/* Success Modal */}
      {successModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-sm rounded-2xl p-8 text-center"
            style={{
              background: "rgba(24, 24, 27, 0.65)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              boxShadow: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
            }}
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4">
              <span className="text-xl">✓</span>
            </div>

            <h3 className="text-xl font-bold text-white mb-2">
              Workspace Initialized
            </h3>

            <p className="text-xs leading-relaxed mb-6" style={{ color: "#A1A1AA" }}>
              Your enterprise workspace config is complete. Share the Workspace Key below with your team nodes to sync client terminals.
            </p>

            <div
              className="p-4 border mb-6"
              style={{
                background: "rgba(10, 10, 12, 0.3)",
                borderColor: "rgba(255, 255, 255, 0.04)",
                borderRadius: "12px",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
              }}
            >
              <p className="font-mono-label mb-2" style={{ color: "#71717A", fontSize: "10px" }}>
                WORKSPACE KEY
              </p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl font-bold tracking-widest text-white font-mono">
                  {createdCompanyId}
                </span>
                <button
                  onClick={handleCopyCompanyId}
                  className="rounded p-2 text-slate-400 hover:bg-[#18181B] hover:text-white transition cursor-pointer"
                  title="Copy Key"
                >
                  {copied ? <FaCheck className="text-emerald-400" /> : <FaCopy />}
                </button>
              </div>
            </div>

            <button
              onClick={handleContinue}
              className="w-full py-3 text-sm font-semibold transition-all duration-200 hover:opacity-90 cursor-pointer"
              style={{
                background: "#FFFFFF",
                color: "#0A0A0C",
                borderRadius: "8px",
              }}
            >
              Go to Dashboard →
            </button>
          </motion.div>
        </div>
      )}
    </MainLayout>
  );
}

export default Signup;
