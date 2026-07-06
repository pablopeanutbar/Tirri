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
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs hover:shadow-md transition duration-300 flex flex-col justify-between">
      <div className="space-y-4">
        {/* Title and Badge */}
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-bold text-slate-900 line-clamp-1">{project.name}</h3>
          {onStatusChange ? (
            <select
              value={project.status}
              onChange={(e) => onStatusChange(project.id, e.target.value)}
              className="text-xs font-bold rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition cursor-pointer"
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
        <p className="text-sm text-slate-500 line-clamp-2 min-h-[40px] leading-relaxed">
          {project.description}
        </p>

        {/* Progress Bar (Optional) */}
        {progress !== null && (
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span>Project Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-blue-600 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Metadata grid */}
        <div className="grid grid-cols-2 gap-4 border-t border-slate-50 pt-4 text-xs font-medium text-slate-500">
          <div className="flex items-center gap-2">
            <FiCalendar className="text-slate-400" size={15} />
            <span>Deadline: {project.deadline}</span>
          </div>
          <div className="flex items-center gap-2">
            <FiDollarSign className="text-slate-400" size={15} />
            <span>Budget: ${Number(project.budget).toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Footer (Avatars + Actions) */}
      <div className="mt-6 flex items-center justify-between border-t border-slate-50 pt-4">
        <div className="flex items-center">
          <AvatarGroup members={assignedMembers} max={3} />
          {coworkerText ? (
            <span className="ml-2.5 text-xs text-slate-400 font-medium">{coworkerText}</span>
          ) : (
            <span className="ml-2.5 text-xs text-slate-400 font-medium">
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
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition cursor-pointer"
                title="Edit Project"
              >
                <FiEdit2 size={15} />
              </button>
            )}
            {onDelete && (
              <button
                onClick={onDelete}
                className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 transition cursor-pointer"
                title="Delete Project"
              >
                <FiTrash2 size={15} />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;
