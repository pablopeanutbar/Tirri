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
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs flex flex-col md:flex-row md:items-center md:justify-between gap-4 hover:shadow-xs transition">
      <div className="space-y-2 max-w-xl flex-1">
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge type="priority" value={task.priority} />
          <StatusBadge type="status" value={task.status} />
        </div>

        {/* Title & Description */}
        <h3 className="text-base font-bold text-slate-900">{task.title}</h3>
        <p className="text-sm text-slate-500 leading-relaxed">{task.description}</p>

        {/* Metadata info */}
        <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-400">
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
                <span className="text-rose-500 italic">Unassigned</span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Action block */}
      <div className="border-t md:border-t-0 pt-4 md:pt-0 flex items-center justify-between md:justify-end gap-4 shrink-0">
        {!onStatusChange && assignee && (
          <div className="hidden md:flex items-center gap-2">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-[11px] font-bold text-blue-600 border border-blue-100"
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
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition cursor-pointer"
                title="Edit Task"
              >
                <FiEdit2 size={15} />
              </button>
            )}
            {onDelete && (
              <button
                onClick={onDelete}
                className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 transition cursor-pointer"
                title="Delete Task"
              >
                <FiTrash2 size={15} />
              </button>
            )}
          </div>
        )}

        {/* Employee Status Change controls */}
        {onStatusChange && (
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Update status:</span>
            <div className="flex items-center gap-1.5">
              {task.status !== "Pending" && (
                <button
                  onClick={() => onStatusChange(task.id, "Pending")}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50 text-slate-500 border border-slate-100 hover:bg-slate-100 hover:text-slate-900 transition cursor-pointer"
                  title="Set as Pending"
                >
                  <FiInbox size={15} />
                </button>
              )}

              {task.status !== "In Progress" && (
                <button
                  onClick={() => onStatusChange(task.id, "In Progress")}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100 hover:bg-blue-600 hover:text-white transition cursor-pointer"
                  title="Start Progress"
                >
                  <FiPlay size={15} />
                </button>
              )}

              {task.status !== "Completed" && (
                <button
                  onClick={() => onStatusChange(task.id, "Completed")}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 hover:bg-emerald-600 hover:text-white transition cursor-pointer"
                  title="Complete Task"
                >
                  <FiCheckCircle size={15} />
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
