import StatusBadge from "../StatusBadge";
import AvatarGroup from "../AvatarGroup";
import { FiCalendar, FiDollarSign, FiEdit2, FiTrash2 } from "react-icons/fi";

function ProjectCard({
  project,
  assignedMembers = [],
  progress = null,
  onEdit = null,
  onDelete = null,
  coworkerText = "",
  onStatusChange = null,
}) {
  return (
    <div
      className="p-6 transition-all duration-300 flex flex-col justify-between rounded-2xl border"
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
      <div className="space-y-4">
        {/* Title and Badge */}
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-bold text-white line-clamp-1">{project.name}</h3>
          {onStatusChange ? (
            <select
              value={project.status}
              onChange={(e) => onStatusChange(project.id, e.target.value)}
              className="text-xs font-semibold rounded bg-[#0A0A0C] border border-[#27272A] px-2.5 py-1.5 text-white outline-none focus:border-zinc-400 transition cursor-pointer"
            >
              <option value="Planning">Planning</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          ) : (
            <StatusBadge type="status" value={project.status} />
          )}
        </div>

        {/* Description */}
        <p className="text-sm text-zinc-400 line-clamp-2 min-h-[40px] leading-relaxed">
          {project.description}
        </p>

        {/* Progress Bar (Optional) */}
        {progress !== null && (
          <div className="space-y-2 pt-2">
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

        {/* Metadata grid */}
        <div
          className="grid grid-cols-2 gap-4 pt-4 text-xs font-semibold"
          style={{ borderTop: "1px solid rgba(39, 39, 42, 0.4)", color: "#71717A" }}
        >
          <div className="flex items-center gap-2">
            <FiCalendar className="text-zinc-500" size={15} />
            <span>Deadline: {project.deadline}</span>
          </div>
          <div className="flex items-center gap-2">
            <FiDollarSign className="text-zinc-500" size={15} />
            <span>Budget: ${Number(project.budget).toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Footer (Avatars + Actions) */}
      <div
        className="mt-6 flex items-center justify-between pt-4"
        style={{ borderTop: "1px solid rgba(39, 39, 42, 0.4)" }}
      >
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
