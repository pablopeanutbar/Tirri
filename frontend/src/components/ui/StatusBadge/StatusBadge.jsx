import clsx from "clsx";

function StatusBadge({ type = "status", value }) {
  const getBadgeStyles = () => {
    switch (value) {
      // Priorities
      case "High":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      case "Medium":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case "Low":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";

      // Projects & Tasks Completed, Employee Active
      case "Completed":
      case "Active":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "In Progress":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      
      // Project Planning / On Hold
      case "Planning":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      case "On Hold":
      case "Inactive":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20";

      // Task Pending
      case "Pending":
      default:
        return "bg-zinc-800 text-zinc-400 border-zinc-700";
    }
  };

  const getIndicatorStyles = () => {
    switch (value) {
      case "High":
      case "On Hold":
      case "Inactive":
        return "bg-rose-500";
      case "Medium":
      case "Planning":
        return "bg-amber-500";
      case "Low":
      case "In Progress":
        return "bg-blue-500";
      case "Completed":
      case "Active":
        return "bg-emerald-500";
      case "Pending":
      default:
        return "bg-zinc-500";
    }
  };

  const showDot = type === "status";

  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold font-mono tracking-wider uppercase",
        getBadgeStyles()
      )}
    >
      {showDot && (
        <span className={clsx("mr-1.5 h-1 w-1 rounded-full shrink-0", getIndicatorStyles())}></span>
      )}
      {value}
    </span>
  );
}

export default StatusBadge;
