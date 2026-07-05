function AvatarGroup({ members = [], max = 3, className = "" }) {
  return (
    <div className={`flex items-center ${className}`}>
      <div className="flex -space-x-2 overflow-hidden">
        {members.slice(0, max).map((emp) => {
          const initials = emp.name
            ? emp.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase()
                .slice(0, 2)
            : "??";

          return (
            <div
              key={emp.id}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 border-2 border-white text-xs font-semibold text-blue-600 shrink-0"
              title={emp.name}
            >
              {initials}
            </div>
          );
        })}
        {members.length > max && (
          <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 border-2 border-white text-xs font-semibold text-slate-600 shrink-0">
            +{members.length - max}
          </div>
        )}
      </div>
    </div>
  );
}

export default AvatarGroup;
