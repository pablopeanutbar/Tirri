import DashboardLayout from "../../layouts/DashboardLayout";
import { useAuth, useData } from "../../hooks";
import { FiUser, FiMail, FiShield, FiBriefcase, FiGrid, FiHome, FiHash } from "react-icons/fi";
import { motion } from "framer-motion";

function EmployeeProfile() {
  const { user } = useAuth();
  const { employees } = useData();

  // Find detailed info in local context
  const currentEmployee = employees.find(
    (emp) => emp.email.toLowerCase() === user?.email.toLowerCase()
  );

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "EMP";

  // Animation variants (matching HR Dashboard)
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <DashboardLayout>
      <motion.div
        className="space-y-8 max-w-2xl mx-auto w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center">
          <span className="font-mono-label text-[10px]" style={{ color: "#71717A" }}>
            AUTHENTICATED CONSOLE IDENTITY
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-white mt-1">My Profile</h1>
          <p className="text-xs text-zinc-400 mt-1">
            View your employment details and system roles.
          </p>
        </motion.div>

        {/* Profile Details Card */}
        <motion.div
          variants={itemVariants}
          className="overflow-hidden rounded-2xl border"
          style={{ background: "#18181B", borderColor: "#27272A" }}
        >
          {/* Header Banner */}
          <div className="h-32 bg-[#0A0A0C]" style={{ borderBottom: "1px solid #27272A" }}></div>

          <div className="relative px-6 pb-8">
            {/* Avatar Circle */}
            <div
              className="absolute -top-12 left-1/2 -translate-x-1/2 flex h-24 w-24 items-center justify-center rounded-full border-4 font-bold text-2xl"
              style={{
                backgroundColor: "#0A0A0C",
                borderColor: "#18181B",
                borderWidth: "4px",
                color: "#FFFFFF",
              }}
            >
              {initials}
            </div>

            <div className="pt-16 space-y-6">
              <div className="text-center">
                <h2 className="text-xl font-bold text-white leading-tight">{user?.name}</h2>
                <p className="text-xs font-semibold text-zinc-400 mt-1 uppercase font-mono tracking-wider">
                  {currentEmployee?.designation || user?.designation || "Staff Member"}
                </p>
              </div>

              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 text-sm"
                style={{ borderTop: "1px solid rgba(39, 39, 42, 0.4)" }}
              >
                {/* Full name field */}
                <div className="flex items-center gap-3.5">
                  <FiUser className="text-zinc-500 flex-shrink-0" size={18} />
                  <div>
                    <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>FULL NAME</span>
                    <div className="text-xs font-semibold text-white mt-0.5">{user?.name}</div>
                  </div>
                </div>

                {/* Email address field */}
                <div className="flex items-center gap-3.5">
                  <FiMail className="text-zinc-500 flex-shrink-0" size={18} />
                  <div>
                    <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>EMAIL ADDRESS</span>
                    <div className="text-xs font-semibold text-white mt-0.5">{user?.email}</div>
                  </div>
                </div>

                {/* Company Name field */}
                <div className="flex items-center gap-3.5">
                  <FiHome className="text-zinc-500 flex-shrink-0" size={18} />
                  <div>
                    <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>COMPANY NAME</span>
                    <div className="text-xs font-semibold text-white mt-0.5">{user?.companyName || "tiRRi Technologies"}</div>
                  </div>
                </div>

                {/* Company ID field */}
                <div className="flex items-center gap-3.5">
                  <FiHash className="text-zinc-500 flex-shrink-0" size={18} />
                  <div>
                    <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>COMPANY ID</span>
                    <div className="text-xs font-semibold text-white mt-0.5">{user?.companyId || "TIRRI"}</div>
                  </div>
                </div>

                {/* Designation field */}
                <div className="flex items-center gap-3.5">
                  <FiBriefcase className="text-zinc-500 flex-shrink-0" size={18} />
                  <div>
                    <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>DESIGNATION</span>
                    <div className="text-xs font-semibold text-white mt-0.5">
                      {currentEmployee?.designation || user?.designation || "Software Engineer"}
                    </div>
                  </div>
                </div>

                {/* Department field */}
                <div className="flex items-center gap-3.5">
                  <FiGrid className="text-zinc-500 flex-shrink-0" size={18} />
                  <div>
                    <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>DEPARTMENT</span>
                    <div className="text-xs font-semibold text-white mt-0.5">
                      {currentEmployee?.department || "Engineering"}
                    </div>
                  </div>
                </div>

                {/* Clearance Level field */}
                <div className="flex items-center gap-3.5">
                  <FiShield className="text-zinc-500 flex-shrink-0" size={18} />
                  <div>
                    <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>SYSTEM SECURITY ROLE</span>
                    <div className="mt-1">
                      <span className="inline-flex rounded-full bg-blue-500/10 border border-blue-500/20 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-blue-400 font-mono">
                        {user?.role}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </DashboardLayout>
  );
}

export default EmployeeProfile;
