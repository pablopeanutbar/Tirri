import clsx from "clsx";

function Input({
  label,
  error,
  leftIcon,
  className = "",
  ...props
}) {
  return (
    <div className="space-y-1 w-full">

      {label && (
        <label className="text-xs font-semibold text-slate-600">
          {label}
        </label>
      )}

      <div className="relative flex items-center w-full">
        {leftIcon && (
          <span className="absolute left-3.5 text-slate-400 select-none">
            {leftIcon}
          </span>
        )}
        <input
          {...props}
          className={clsx(
              "w-full rounded-xl border py-2.5 outline-none transition-all duration-300 ease-out text-sm",
              leftIcon ? "pl-10 pr-4" : "px-4",
              error 
                ? "border-red-400 bg-red-50/10 focus:border-red-500 focus:ring-4 focus:ring-red-100" 
                : "border-slate-200 bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100/80 shadow-xs",
              className
          )}
        />
      </div>

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}

    </div>
  );
}

export default Input;