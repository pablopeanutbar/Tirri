import clsx from "clsx";

function Input({
  label,
  error,
  leftIcon,
  className = "",
  ...props
}) {
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label className="font-mono-label text-[10px]" style={{ color: "#71717A" }}>
          {label}
        </label>
      )}

      <div className="relative flex items-center w-full">
        {leftIcon && (
          <span className="absolute left-3.5 text-zinc-500 select-none">
            {leftIcon}
          </span>
        )}
        <input
          {...props}
          className={clsx(
              "w-full rounded-xl border py-2.5 text-white placeholder-zinc-500 outline-none transition-all duration-200 text-sm",
              leftIcon ? "pl-10 pr-4" : "px-4",
              error 
                ? "border-red-500/30 bg-red-500/5 focus:border-red-500" 
                : "border-[#27272A] bg-[#0A0A0C] focus:border-zinc-400",
              className
          )}
        />
      </div>

      {error && (
        <p className="text-xs text-red-400 mt-1">
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;