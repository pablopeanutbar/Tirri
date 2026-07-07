import { useState, useRef, useEffect } from "react";
import StatusBadge from "../StatusBadge";
import { FiCalendar, FiBriefcase, FiUser, FiEdit2, FiTrash2, FiChevronDown } from "react-icons/fi";

function TaskCard({
  task,
  projectName = "",
  assignee = null,
  onEdit = null,
  onDelete = null,
  onStatusChange = null,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const assigneeInitials = assignee
    ? assignee.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "??";

  return (
    <div
      className="p-5 transition-all duration-300 flex flex-col md:flex-row md:items-center md:justify-between gap-4 rounded-2xl border"
      style={{
        background: "#18181B",
        borderColor: "#27272A",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "#3f3f46";
        e.currentTarget.style.transform = "translateY(-1px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "#27272A";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div className="space-y-2 max-w-xl flex-1">
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge type="priority" value={task.priority} />
          {onStatusChange ? (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider font-mono border transition-all duration-200 cursor-pointer ${
                  task.status === "Completed"
                    ? "bg-emerald-500/10 text-emerald-450 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20"
                    : task.status === "In Progress"
                    ? "bg-blue-500/10 text-blue-450 text-blue-400 border-blue-500/20 hover:bg-blue-500/20"
                    : "bg-zinc-500/10 text-zinc-400 border-zinc-500/20 hover:bg-zinc-500/20"
                }`}
              >
                <span>{task.status}</span>
                <FiChevronDown size={11} className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
              </button>

              {isOpen && (
                <div
                  className="absolute left-0 mt-1.5 w-32 rounded-xl border p-1 shadow-2xl z-20 space-y-0.5"
                  style={{
                    background: "#0A0A0C",
                    borderColor: "#27272A",
                  }}
                >
                  {[
                    { value: "Pending", label: "Pending", color: "#71717A" },
                    { value: "In Progress", label: "In Progress", color: "#3b82f6" },
                    { value: "Completed", label: "Completed", color: "#10b981" },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        onStatusChange(task.id, opt.value);
                        setIsOpen(false);
                      }}
                      className="w-full text-left px-2.5 py-1.5 rounded-lg text-[10px] font-medium text-zinc-350 hover:bg-[#18181B] hover:text-white transition flex items-center gap-2 cursor-pointer"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: opt.color }}
                      />
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <StatusBadge type="status" value={task.status} />
          )}
        </div>

        {/* Title & Description */}
        <h3 className="text-base font-bold text-white">{task.title}</h3>
        <p className="text-sm text-zinc-400 leading-relaxed">{task.description}</p>

        {/* Metadata info */}
        <div className="flex flex-wrap gap-4 text-xs font-semibold text-zinc-500">
          <div className="flex items-center gap-1.5">
            <FiBriefcase size={14} />
            <span>Project: {projectName}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FiCalendar size={14} />
            <span>Due: {task.deadline}</span>
          </div>
          {!onStatusChange && (
            <div className="flex items-center gap-1.5">
              <FiUser size={14} />
              {assignee ? (
                <span>Assigned to: {assignee.name}</span>
              ) : (
                <span className="text-rose-450 italic">Unassigned</span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Action block */}
      <div
        className="pt-4 md:pt-0 flex items-center justify-between md:justify-end gap-4 shrink-0"
        style={{ borderTop: "1px solid transparent" }}
      >
        {!onStatusChange && assignee && (
          <div className="hidden md:flex items-center gap-2">
            <div
              className="flex h-8 w-8 items-center justify-center rounded font-semibold text-xs border"
              style={{
                background: "#0A0A0C",
                borderColor: "#27272A",
                color: "#FFFFFF",
              }}
              title={assignee.name}
            >
              {assigneeInitials}
            </div>
          </div>
        )}

        {/* HR Edit/Delete controls */}
        {(onEdit || onDelete) && (
          <div className="flex items-center gap-1.5">
            {onEdit && (
              <button
                onClick={onEdit}
                className="rounded p-1.5 text-zinc-400 hover:bg-[#0A0A0C] hover:text-white border border-transparent hover:border-[#27272A] transition cursor-pointer"
                title="Edit Task"
              >
                <FiEdit2 size={13} />
              </button>
            )}
            {onDelete && (
              <button
                onClick={onDelete}
                className="rounded p-1.5 text-red-400 hover:bg-red-500/5 border border-transparent hover:border-red-500/10 transition cursor-pointer"
                title="Delete Task"
              >
                <FiTrash2 size={13} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskCard;
