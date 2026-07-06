import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaEye, FaEyeSlash, FaCopy, FaCheck } from "react-icons/fa";
import { FiHome, FiUsers, FiCheckSquare, FiTrendingUp } from "react-icons/fi";
import { motion } from "framer-motion";
import Input from "../../components/ui/Input";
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

    const res = signup(name, email, companyName, companyId, password);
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
    <div className="grid min-h-screen lg:grid-cols-2">

      {/* Left Side — Branded Panel */}
      <div className="relative hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-16 text-white lg:flex lg:flex-col lg:justify-center overflow-hidden">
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
              Build Your Team
            </h1>
            <p className="text-lg text-blue-100/90 leading-relaxed font-medium">
              Create your company workspace and start managing your team effortlessly.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-12 space-y-6">
            <div className="flex items-center gap-4 group">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-md border border-white/10 group-hover:scale-110 transition duration-300">
                <FiHome size={20} />
              </div>
              <div className="font-semibold text-base tracking-wide text-slate-100">Create Your Company Workspace</div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-md border border-white/10 group-hover:scale-110 transition duration-300">
                <FiUsers size={20} />
              </div>
              <div className="font-semibold text-base tracking-wide text-slate-100">Add & Manage Employees</div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-md border border-white/10 group-hover:scale-110 transition duration-300">
                <FiCheckSquare size={20} />
              </div>
              <div className="font-semibold text-base tracking-wide text-slate-100">Assign Projects & Tasks</div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white backdrop-blur-md border border-white/10 group-hover:scale-110 transition duration-300">
                <FiTrendingUp size={20} />
              </div>
              <div className="font-semibold text-base tracking-wide text-slate-100">Track Team Progress</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Right Side — Signup Form */}

      <div className="flex items-center justify-center bg-gray-50 px-4 py-8">

        <div className="w-full max-w-md rounded-2xl bg-white p-10 shadow-lg">

          <h2 className="text-3xl font-bold">
            Create a Workspace
          </h2>

          <p className="mt-2 text-gray-500">
            Set up your company workspace on tiRRi
          </p>

          {error && (
            <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600 border border-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">

            <div>
              <Input
                label="HR Name"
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
                label="Company Name"
                type="text"
                placeholder="e.g. Acme Technologies"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
            </div>

            <div>
              <Input
                label="Company ID"
                type="text"
                placeholder="e.g. ACME (unique identifier)"
                value={companyId}
                onChange={(e) => setCompanyId(e.target.value.toUpperCase())}
              />
              <p className="mt-1 text-xs text-gray-400">
                This ID will be used by employees to log in. Choose something memorable.
              </p>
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
              Create Workspace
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

      {/* Success Modal — Show Company ID */}
      {successModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl border border-slate-100 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
              <span className="text-3xl">✅</span>
            </div>

            <h3 className="mt-4 text-xl font-bold text-slate-900">
              Workspace Created!
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Your company workspace has been set up. Share the Company ID below with your employees so they can log in.
            </p>

            <div className="mt-6 rounded-xl bg-slate-50 border border-slate-200 p-4">
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                Company ID
              </p>
              <div className="mt-2 flex items-center justify-center gap-2">
                <span className="text-2xl font-bold text-blue-600 tracking-wider">
                  {createdCompanyId}
                </span>
                <button
                  onClick={handleCopyCompanyId}
                  className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer"
                  title="Copy Company ID"
                >
                  {copied ? <FaCheck className="text-emerald-500" /> : <FaCopy />}
                </button>
              </div>
            </div>

            <button
              onClick={handleContinue}
              className="mt-6 w-full rounded-xl bg-blue-600 p-3 text-white font-medium hover:bg-blue-700 transition cursor-pointer"
            >
              Go to Dashboard →
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default Signup;
