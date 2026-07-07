import { motion } from "framer-motion";
import { steps } from "../../../data/howItWorks";

function HowItWorks() {
  return (
    <section
      id="about"
      className="relative overflow-hidden"
      style={{ background: "transparent", padding: "80px 0" }}
    >
      {/* Subtle top divider */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: "1px", background: "#27272A" }}
      />

      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section header */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span
            className="inline-flex items-center mb-5 font-mono-label"
            style={{
              color: "#A1A1AA",
              fontSize: "11px",
              background: "rgba(24, 24, 27, 0.45)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "9999px",
              padding: "5px 14px",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
            }}
          >
            DEPLOYMENT FLOW
          </span>
          <h2
            className="display-lg"
            style={{ color: "#FFFFFF", fontSize: "clamp(28px, 4vw, 48px)" }}
          >
            From initialization
            <br />
            <span style={{ color: "#A1A1AA" }}>to full orchestration.</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line — desktop */}
          <div
            className="hidden lg:block absolute"
            style={{
              top: "22px",
              left: "44px",
              right: "44px",
              height: "1px",
              background: "#27272A",
              zIndex: 0,
            }}
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6 relative" style={{ zIndex: 1 }}>
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                className="flex flex-col items-start lg:items-center text-left lg:text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {/* Step number circle */}
                <div
                  className="flex items-center justify-center mb-6 font-mono-label relative"
                  style={{
                    width: "44px",
                    height: "44px",
                    background: "rgba(24, 24, 27, 0.45)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: "9999px",
                    color: "#FFFFFF",
                    fontSize: "13px",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)",
                  }}
                >
                  {/* Subtle glow ring */}
                  <div
                    className="absolute inset-[-3px] rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)",
                    }}
                  />
                  <span className="relative">0{step.number}</span>
                </div>

                {/* Content */}
                <h3
                  className="text-base font-semibold mb-2"
                  style={{ color: "#FFFFFF" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm leading-relaxed max-w-[240px]"
                  style={{ color: "#A1A1AA" }}
                >
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;