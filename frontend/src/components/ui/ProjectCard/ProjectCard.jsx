import { useState, useRef, useEffect } from "react";
import StatusBadge from "../StatusBadge";
import AvatarGroup from "../AvatarGroup";
import { FiCalendar, FiDollarSign, FiEdit2, FiTrash2, FiChevronDown } from "react-icons/fi";

function ProjectCard({
  project,
  assignedMembers = [],
  progress = null,
  onEdit = null,
  onDelete = null,
  coworkerText = "",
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
  return (
    <div
      className="p-5 transition-all duration-300 flex flex-col justify-between rounded-2xl border"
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
      <div className="space-y-3.5">
        {/* Badges/Status Dropdown row */}
        <div className="flex flex-wrap items-center gap-2">
          {onStatusChange ? (
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider font-mono border transition-all duration-200 cursor-pointer ${
                  project.status === "Completed"
                    ? "bg-emerald-500/10 text-emerald-450 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20"
                    : project.status === "In Progress"
                    ? "bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/20"
                    : "bg-zinc-500/10 text-zinc-400 border-zinc-500/20 hover:bg-zinc-500/20"
                }`}
              >
                <span>{project.status}</span>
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
                    { value: "Planning", label: "Planning", color: "#71717A" },
                    { value: "In Progress", label: "In Progress", color: "#3b82f6" },
                    { value: "Completed", label: "Completed", color: "#10b981" },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        onStatusChange(project.id, opt.value);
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
            <StatusBadge type="status" value={project.status} />
          )}
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-white line-clamp-1">{project.name}</h3>

        {/* Description */}
        <p className="text-sm text-zinc-400 line-clamp-2 min-h-[40px] leading-relaxed">
          {project.description}
        </p>

        {/* Progress Bar (Optional) */}
        {progress !== null && (
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between text-xs font-semibold text-zinc-400">
              <span>Project Progress</span>
              <span className="font-mono">{progress}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#0A0A0C] border border-[#27272A]/40 overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Metadata info */}
        <div className="flex flex-wrap gap-4 text-xs font-semibold text-zinc-500 pt-1">
          <div className="flex items-center gap-1.5">
            <FiCalendar size={14} />
            <span>Due: {project.deadline}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FiDollarSign size={14} />
            <span>Budget: ${Number(project.budget).toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Footer (Avatars + Actions) */}
      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-center">
          <AvatarGroup members={assignedMembers} max={3} />
          {coworkerText ? (
            <span className="ml-2.5 text-xs text-zinc-500 font-semibold">{coworkerText}</span>
          ) : (
            <span className="ml-2.5 text-xs text-zinc-500 font-semibold">
              {assignedMembers.length === 0
                ? "No team assigned"
                : `${assignedMembers.length} assigned`}
            </span>
          )}
        </div>

        {/* Action icons */}
        {(onEdit || onDelete) && (
          <div className="flex items-center gap-1.5">
            {onEdit && (
              <button
                onClick={onEdit}
                className="rounded p-1.5 text-zinc-400 hover:bg-[#0A0A0C] hover:text-white border border-transparent hover:border-[#27272A] transition cursor-pointer"
                title="Edit Project"
              >
                <FiEdit2 size={13} />
              </button>
            )}
            {onDelete && (
              <button
                onClick={onDelete}
                className="rounded p-1.5 text-red-400 hover:bg-red-500/5 border border-transparent hover:border-red-500/10 transition cursor-pointer"
                title="Delete Project"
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

export default ProjectCard;
