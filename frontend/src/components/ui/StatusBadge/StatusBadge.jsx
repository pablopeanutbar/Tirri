import clsx from "clsx";

function StatusBadge({ type = "status", value }) {
  const getBadgeStyles = () => {
    switch (value) {
      // Priorities
      case "High":
        return "bg-rose-50 text-rose-700 border-rose-100";
      case "Medium":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "Low":
        return "bg-blue-50 text-blue-700 border-blue-100";

      // Projects & Tasks Completed
      case "Completed":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "In Progress":
        return "bg-blue-50 text-blue-700 border-blue-100";
      
      // Project Planning / On Hold
      case "Planning":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "On Hold":
        return "bg-rose-50 text-rose-700 border-rose-100";

      // Task Pending
      case "Pending":
      default:
        return "bg-slate-50 text-slate-700 border-slate-100";
    }
  };

  const getIndicatorStyles = () => {
    switch (value) {
      case "High":
      case "On Hold":
        return "bg-rose-500";
      case "Medium":
      case "Planning":
        return "bg-amber-500";
      case "Low":
      case "In Progress":
        return "bg-blue-500";
      case "Completed":
        return "bg-emerald-500";
      case "Pending":
      default:
        return "bg-slate-400";
    }
  };

  const showDot = type === "status";

  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold tracking-wide",
        getBadgeStyles()
      )}
    >
      {showDot && (
        <span className={clsx("mr-1.5 h-1.5 w-1.5 rounded-full shrink-0", getIndicatorStyles())}></span>
      )}
      {value}
    </span>
  );
}

export default StatusBadge;
