import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiBell,
  FiChevronDown,
  FiMenu,
  FiSearch,
  FiUser,
  FiLogOut,
} from "react-icons/fi";
import { useAuth, useData } from "../../../hooks";

function Topbar() {
  const { user, logout } = useAuth();
  const { employees, projects, tasks } = useData();
  const [isOpen, setIsOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const dropdownRef = useRef(null);
  const notifRef = useRef(null);
  const navigate = useNavigate();

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "TP";

  // Handle click outside to close dropdowns
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotifOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Find current employee
  const currentEmployee = employees.find(
    (emp) => emp.email.toLowerCase() === user?.email.toLowerCase()
  );
  const empId = currentEmployee?.id || "";

  let notificationsList = [];
  let hasNotifications = false;

  if (user?.role === "hr") {
    // HR notifications: completed tasks and projects
    const completedProjects = projects
      .filter((p) => p.status === "Completed")
      .map((p) => ({
        id: p.id,
        text: `Project "${p.name}" has been marked Completed.`,
        subtext: "COMPLETED PROJECT ARCHITECTURE",
      }));

    const completedTasks = tasks
      .filter((t) => t.status === "Completed")
      .map((t) => {
        const proj = projects.find((p) => p.id === t.projectId);
        return {
          id: t.id,
          text: `Task "${t.title}" for project "${proj?.name || 'Project'}" has been marked Completed.`,
          subtext: "COMPLETED TASK VECTOR",
        };
      });

    notificationsList = [...completedProjects, ...completedTasks]
      .sort((a, b) => b.id.localeCompare(a.id))
      .slice(0, 5);

    hasNotifications = notificationsList.length > 0;
  } else if (user?.role === "employee") {
    // Employee notifications: latest assigned projects
    const myAssignedProjects = projects
      .filter((p) => p.assignedEmployees.includes(empId))
      .map((p) => ({
        id: p.id,
        text: `You have been assigned to Project "${p.name}".`,
        subtext: `DUE/DEADLINE: ${p.deadline}`,
      }));

    notificationsList = [...myAssignedProjects]
      .sort((a, b) => b.id.localeCompare(a.id))
      .slice(0, 5);

    hasNotifications = notificationsList.length > 0;
  }

  return (
    <header
      className="sticky top-0 z-40 flex h-20 items-center justify-between px-8"
      style={{
        backgroundColor: "#0A0A0C",
        borderBottom: "1px solid #27272A",
      }}
    >
      {/* Left Side */}
      <div className="flex items-center gap-4">
        <button
          className="rounded p-2 text-zinc-400 hover:text-white transition duration-200 lg:hidden"
          style={{ background: "#18181B", border: "1px solid #27272A" }}
        >
          <FiMenu size={20} />
        </button>

        {/* Custom Dark Search Input */}
        <div className="relative hidden md:block">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
            <FiSearch size={16} />
          </span>
          <input
            type="text"
            placeholder="Search workspace..."
            className="w-64 pl-10 pr-4 py-2 bg-[#18181B] border border-[#27272A] rounded text-sm text-white placeholder-zinc-650 placeholder-zinc-500 focus:outline-none focus:border-zinc-450 focus:border-zinc-400 transition-colors"
          />
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-5">
        {/* Notification Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="relative rounded p-2 text-zinc-400 hover:text-white hover:bg-[#18181B] border border-transparent hover:border-[#27272A] transition-all duration-200 cursor-pointer"
          >
            <FiBell size={20} />
            {hasNotifications && (
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
            )}
          </button>

          <AnimatePresence>
            {isNotifOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-0 mt-2 w-80 rounded-2xl border p-2 shadow-2xl z-50 space-y-1"
                style={{
                  backgroundColor: "#18181B",
                  borderColor: "#27272A",
                }}
              >
                <div className="px-3 py-2 pb-2.5 flex items-center justify-between" style={{ borderBottom: "1px solid #27272A" }}>
                  <span className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                    Notifications
                  </span>
                  {hasNotifications && (
                    <span className="inline-block rounded-full bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 text-[9px] font-bold font-mono">
                      NEW
                    </span>
                  )}
                </div>

                <div className="py-1 max-h-[300px] overflow-y-auto divide-y divide-[#27272A]/50">
                  {notificationsList.length === 0 ? (
                    <p className="text-xs text-zinc-500 py-6 italic text-center">No recent alerts in this vector.</p>
                  ) : (
                    notificationsList.map((item) => (
                      <div key={item.id} className="px-3 py-3 hover:bg-[#0A0A0C] transition duration-150 space-y-1">
                        <p className="text-xs text-zinc-300 leading-normal">
                          {item.text}
                        </p>
                        {item.subtext && (
                          <p className="text-[10px] text-zinc-500 font-mono">
                            {item.subtext}
                          </p>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-3 rounded-xl p-1.5 transition-colors cursor-pointer"
            style={{
              background: isOpen ? "#18181B" : "transparent",
              border: isOpen ? "1px solid #27272A" : "1px solid transparent",
            }}
            onMouseEnter={(e) => {
              if (!isOpen) {
                e.currentTarget.style.background = "#18181B";
                e.currentTarget.style.borderColor = "#27272A";
              }
            }}
            onMouseLeave={(e) => {
              if (!isOpen) {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "transparent";
              }
            }}
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-800 font-semibold text-white text-xs">
              {initials}
            </div>

            <div className="hidden text-left md:block">
              <h3 className="text-xs font-semibold text-white leading-tight">
                {user?.name || "Guest"}
              </h3>
              <p className="text-[10px] text-zinc-400 mt-0.5 leading-none">
                {user?.designation || "User"}
              </p>
            </div>

            <FiChevronDown className="hidden md:block text-zinc-400" size={14} />
          </button>

          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.95 }}
                transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-0 mt-2 w-56 rounded-2xl border p-2 shadow-2xl z-50"
                style={{
                  backgroundColor: "#18181B",
                  borderColor: "#27272A",
                }}
              >
                <div className="px-3 py-2 pb-3" style={{ borderBottom: "1px solid #27272A" }}>
                  <p className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>
                    Workspace ID
                  </p>
                  <p className="text-xs font-bold text-white mt-1 font-mono tracking-wider">
                    {user?.companyId || "N/A"}
                  </p>
                </div>

                <div className="py-1">
                  <Link
                    to={user?.role === "hr" ? "/hr/profile" : "/employee/profile"}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-zinc-300 hover:bg-[#0A0A0C] hover:text-white transition duration-200"
                  >
                    <FiUser size={14} />
                    <span>My Profile</span>
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-red-400 hover:bg-red-500/5 transition duration-200 cursor-pointer text-left"
                  >
                    <FiLogOut size={14} />
                    <span>Logout</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

export default Topbar;