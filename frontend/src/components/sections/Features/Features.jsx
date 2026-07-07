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
        background: "#0A0A0C",
        border: "1px solid #27272A",
        borderRadius: "12px",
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
              background: "#18181B",
              border: "1px solid #27272A",
              borderRadius: "9999px",
              padding: "5px 14px",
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
            background: "#18181B",
            border: "1px solid #27272A",
            borderRadius: "16px",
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
                className="group transition-all duration-200 cursor-default"
                style={{
                  background: "#18181B",
                  border: "1px solid #27272A",
                  borderRadius: "16px",
                  padding: "24px",
                }}
                whileHover={{
                  y: -3,
                  boxShadow: "0 8px 30px -12px rgba(0,0,0,0.5)",
                  borderColor: "#3f3f46",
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