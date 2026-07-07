import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function CTA() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "transparent", padding: "80px 0" }}
    >
      {/* Top divider */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: "1px", background: "#27272A" }}
      />

      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          className="relative overflow-hidden text-center"
          style={{
            background: "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)",
            backdropFilter: "blur(24px) saturate(180%)",
            WebkitBackdropFilter: "blur(24px) saturate(180%)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "16px",
            boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.15), 0 12px 40px 0 rgba(0, 0, 0, 0.5)",
            padding: "64px 24px",
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Radial glow overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 50% 60% at 50% 30%, rgba(255,255,255,0.02) 0%, transparent 70%)",
            }}
          />

          <div className="relative max-w-[560px] mx-auto" style={{ zIndex: 1 }}>
            {/* Label */}
            <span
              className="inline-flex items-center mb-6 font-mono-label"
              style={{
                color: "#A1A1AA",
                fontSize: "11px",
                background: "rgba(10, 10, 12, 0.5)",
                border: "1px solid rgba(255, 255, 255, 0.05)",
                borderRadius: "9999px",
                padding: "5px 14px",
                backdropFilter: "blur(4px)",
                WebkitBackdropFilter: "blur(4px)",
              }}
            >
              INITIALIZE WORKSPACE
            </span>

            <h2
              className="display-lg mb-5"
              style={{
                color: "#FFFFFF",
                fontSize: "clamp(24px, 4vw, 42px)",
              }}
            >
              Ready to initialize
              <br />
              your workspace?
            </h2>

            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "#A1A1AA" }}
            >
              Synthesize milestones, assign tasks, and track team progress
              with enterprise-grade speed. Deploy in minutes.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold transition-all duration-200 hover:opacity-90"
                style={{
                  background: "#FFFFFF",
                  color: "#0A0A0C",
                  borderRadius: "8px",
                }}
              >
                Create Workspace
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link
                to="/login"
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
                Login to Account
              </Link>
            </div>

            {/* Enterprise metadata */}
            <div
              className="flex flex-wrap items-center justify-center gap-4 font-mono-label"
              style={{ color: "#71717A", fontSize: "10px" }}
            >
              <span className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full" style={{ background: "#71717A" }} />
                Enterprise-Ready
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full" style={{ background: "#71717A" }} />
                SOC 2 Compliant
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full" style={{ background: "#71717A" }} />
                99.9% SLA
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CTA;