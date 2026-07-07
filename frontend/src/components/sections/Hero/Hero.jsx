import { motion } from "framer-motion";
import { Link } from "react-router-dom";

/* ------------------------------------------------------------------ */
/*  Action Card — "Create", "Manage", "Track"                         */
/* ------------------------------------------------------------------ */
function ActionCard({ title, description, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -4,
        background: "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.03) 100%)",
        borderColor: "rgba(255, 255, 255, 0.18)",
        boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.3), 0 20px 50px 0 rgba(0, 0, 0, 0.65)",
      }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center px-6 py-5 text-center cursor-default transition-all duration-300"
      style={{
        background: "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)",
        backdropFilter: "blur(24px) saturate(180%)",
        WebkitBackdropFilter: "blur(24px) saturate(180%)",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        borderRadius: "16px",
        boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.15), 0 12px 40px 0 rgba(0, 0, 0, 0.5)",
      }}
    >
      <span
        className="text-lg font-semibold tracking-tight"
        style={{ color: "#FFFFFF" }}
      >
        {title}
      </span>
      <span
        className="mt-1.5 text-xs leading-relaxed"
        style={{ color: "#71717A" }}
      >
        {description}
      </span>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero Section                                                       */
/* ------------------------------------------------------------------ */
function Hero() {
  const handleAnchorClick = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element && window.lenis) {
      window.lenis.scrollTo(element);
    } else if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden" style={{ minHeight: "92vh" }}>
      {/* Subtle radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(24, 24, 27, 0.15) 0%, transparent 70%)",
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div
        className="relative flex flex-col items-center justify-center text-center px-6"
        style={{ zIndex: 2, minHeight: "92vh", paddingTop: "80px", paddingBottom: "80px" }}
      >
        <div className="max-w-[800px] mx-auto">
          {/* Display heading with clip-path mask reveal */}
          <motion.h1
            className="display-lg"
            style={{ color: "#FFFFFF" }}
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            Synthesize your projects
            <br />
            into clear strategic vectors.
          </motion.h1>

          {/* Body text */}
          <motion.p
            className="mt-6 mx-auto text-base sm:text-lg leading-relaxed"
            style={{ color: "#A1A1AA", maxWidth: "560px" }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            tiRRi captures ambient telemetry from across your workspace and deploys
            adaptive models to coordinate teams, optimize sprints, and track milestones
            in real time.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="mt-10 flex flex-wrap justify-center gap-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Link
              to="/signup"
              className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold transition-all duration-200 hover:opacity-90"
              style={{
                background: "#FFFFFF",
                color: "#0A0A0C",
                borderRadius: "8px",
              }}
            >
              Get Started
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="mt-px">
                <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <a
              href="#features"
              onClick={(e) => handleAnchorClick(e, "#features")}
              className="inline-flex items-center px-7 py-3 text-sm font-medium transition-all duration-200"
              style={{
                color: "#A1A1AA",
                border: "1px solid #27272A",
                borderRadius: "8px",
                background: "transparent",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#3f3f46";
                e.currentTarget.style.color = "#FFFFFF";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#27272A";
                e.currentTarget.style.color = "#A1A1AA";
              }}
            >
              View Architecture
            </a>
          </motion.div>
        </div>

        {/* Action Cards — Create / Manage / Track */}
        <motion.div
          className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-[680px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <ActionCard
            title="Create"
            description="Initialize workspaces and define project scopes"
            delay={0.75}
          />
          <ActionCard
            title="Manage"
            description="Assign teams, set milestones, orchestrate tasks"
            delay={0.85}
          />
          <ActionCard
            title="Track"
            description="Monitor progress, velocity, and completion in real time"
            delay={0.95}
          />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;