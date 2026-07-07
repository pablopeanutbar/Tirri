import StatusBadge from "../StatusBadge";
import { FiCalendar, FiBriefcase, FiUser, FiEdit2, FiTrash2, FiInbox, FiPlay, FiCheckCircle } from "react-icons/fi";

function TaskCard({
  task,
  projectName = "",
  assignee = null,
  onEdit = null,
  onDelete = null,
  onStatusChange = null,
}) {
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
          <StatusBadge type="status" value={task.status} />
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
                <span className="text-rose-450 text-rose-450 italic">Unassigned</span>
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

        {/* Employee Status Change controls */}
        {onStatusChange && (
          <div className="flex items-center gap-3">
            <span className="font-mono-label text-[9px]" style={{ color: "#71717A" }}>
              UPDATE STATUS:
            </span>
            <div className="flex items-center gap-1.5">
              {task.status !== "Pending" && (
                <button
                  onClick={() => onStatusChange(task.id, "Pending")}
                  className="flex h-8 w-8 items-center justify-center rounded bg-zinc-800/40 text-zinc-400 border border-zinc-700 hover:bg-zinc-850 hover:text-white transition cursor-pointer"
                  title="Set as Pending"
                >
                  <FiInbox size={13} />
                </button>
              )}

              {task.status !== "In Progress" && (
                <button
                  onClick={() => onStatusChange(task.id, "In Progress")}
                  className="flex h-8 w-8 items-center justify-center rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 hover:bg-blue-500/20 hover:text-white transition cursor-pointer"
                  title="Start Progress"
                >
                  <FiPlay size={13} />
                </button>
              )}

              {task.status !== "Completed" && (
                <button
                  onClick={() => onStatusChange(task.id, "Completed")}
                  className="flex h-8 w-8 items-center justify-center rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 hover:text-white transition cursor-pointer"
                  title="Complete Task"
                >
                  <FiCheckCircle size={13} />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskCard;
