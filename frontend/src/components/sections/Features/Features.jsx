import { motion } from "framer-motion";
import { FiLayers, FiUsers, FiCheckCircle, FiBarChart2 } from "react-icons/fi";

/* ------------------------------------------------------------------ */
/*  Simulated bar chart — CSS only, no library needed                 */
/* ------------------------------------------------------------------ */
const chartData = [
  { label: "Mon", value: 65, color: "#FFFFFF" },
  { label: "Tue", value: 82, color: "#FFFFFF" },
  { label: "Wed", value: 45, color: "#FFFFFF" },
  { label: "Thu", value: 90, color: "#FFFFFF" },
  { label: "Fri", value: 72, color: "#FFFFFF" },
  { label: "Sat", value: 30, color: "#3f3f46" },
  { label: "Sun", value: 18, color: "#3f3f46" },
];

function MiniBarChart() {
  return (
    <div className="flex items-end gap-[6px]" style={{ height: "100px" }}>
      {chartData.map((bar, i) => (
        <div key={bar.label} className="flex flex-col items-center gap-2 flex-1">
          <motion.div
            className="w-full rounded-sm"
            style={{
              background: bar.color,
              opacity: bar.color === "#FFFFFF" ? 0.8 : 0.25,
              originY: 1,
            }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            <div style={{ height: `${bar.value}px` }} />
          </motion.div>
          <span className="font-mono-label" style={{ color: "#71717A", fontSize: "9px" }}>
            {bar.label}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  KPI Metric Tile                                                    */
/* ------------------------------------------------------------------ */
function KPITile({ label, value }) {
  return (
    <div
      className="flex flex-col gap-1 px-4 py-3"
      style={{
        background: "rgba(10, 10, 12, 0.3)",
        border: "1px solid rgba(255, 255, 255, 0.04)",
        borderRadius: "12px",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
      }}
    >
      <span className="font-mono-label" style={{ color: "#71717A", fontSize: "10px" }}>
        {label}
      </span>
      <span className="text-xl font-semibold tracking-tight" style={{ color: "#FFFFFF" }}>
        {value}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Feature Card                                                       */
/* ------------------------------------------------------------------ */
const featureItems = [
  {
    icon: FiLayers,
    title: "Project Synthesis",
    description: "Map complex projects into visual roadmaps. Organize streams, track dependencies, and coordinate milestones seamlessly.",
  },
  {
    icon: FiUsers,
    title: "Team Orchestration",
    description: "Connect workforce modules to live tasks. Track availability, align skills, and balance cognitive loads across workspaces.",
  },
  {
    icon: FiCheckCircle,
    title: "Task Vectorization",
    description: "Deconstruct objectives into atomic task units. Assign, monitor, and resolve with full audit trail visibility.",
  },
  {
    icon: FiBarChart2,
    title: "Velocity Analytics",
    description: "Real-time sprint metrics prevent bottlenecks and keep schedules on track without manual status check-ins.",
  },
];

/* ------------------------------------------------------------------ */
/*  Features Section                                                   */
/* ------------------------------------------------------------------ */
function Features() {
  const stagger = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="features"
      className="relative overflow-hidden"
      style={{ background: "transparent", padding: "80px 0" }}
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Section header */}
        <motion.div
          className="mb-16"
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
            ARCHITECTURE
          </span>
          <h2 className="display-lg" style={{ color: "#FFFFFF", fontSize: "clamp(28px, 4vw, 48px)" }}>
            Enterprise-grade infrastructure
            <br />
            <span style={{ color: "#A1A1AA" }}>for modern teams.</span>
          </h2>
        </motion.div>

        {/* Dashboard Panel — nested surface */}
        <motion.div
          className="mb-12"
          style={{
            background: "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)",
            backdropFilter: "blur(24px) saturate(180%)",
            WebkitBackdropFilter: "blur(24px) saturate(180%)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "16px",
            boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.15), 0 12px 40px 0 rgba(0, 0, 0, 0.5)",
            padding: "24px",
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="flex items-center justify-between mb-6">
            <span className="font-mono-label" style={{ color: "#71717A", fontSize: "11px" }}>
              SPRINT VELOCITY — LAST 7 DAYS
            </span>
            <span
              className="inline-flex items-center gap-1.5 font-mono-label"
              style={{ color: "#A1A1AA", fontSize: "11px" }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse-dot" style={{ background: "#22c55e" }} />
              LIVE
            </span>
          </div>

          {/* Chart */}
          <MiniBarChart />

          {/* KPI row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
            <KPITile label="TASKS COMPLETED" value="1,247" />
            <KPITile label="ACTIVE SPRINTS" value="12" />
            <KPITile label="TEAM VELOCITY" value="94%" />
          </div>
        </motion.div>

        {/* 2×2 Feature cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {featureItems.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                className="group transition-all duration-300 cursor-default"
                style={{
                  background: "linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)",
                  backdropFilter: "blur(24px) saturate(180%)",
                  WebkitBackdropFilter: "blur(24px) saturate(180%)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "16px",
                  boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.15), 0 12px 40px 0 rgba(0, 0, 0, 0.5)",
                  padding: "24px",
                }}
                whileHover={{
                  y: -4,
                  background: "linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.03) 100%)",
                  borderColor: "rgba(255, 255, 255, 0.18)",
                  boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.3), 0 20px 50px 0 rgba(0, 0, 0, 0.65)",
                }}
              >
                <div
                  className="flex items-center justify-center mb-4"
                  style={{
                    width: "36px",
                    height: "36px",
                    background: "#27272A",
                    borderRadius: "8px",
                  }}
                >
                  <Icon size={18} style={{ color: "#A1A1AA" }} />
                </div>
                <h3
                  className="text-base font-semibold mb-2"
                  style={{ color: "#FFFFFF" }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#A1A1AA" }}
                >
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Features;