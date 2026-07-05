import clsx from "clsx";

function Input({
  label,
  error,
  leftIcon,
  className = "",
  ...props
}) {
  return (
    <div className="space-y-2 w-full">

      {label && (
        <label className="text-sm font-medium text-slate-700">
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
              "w-full rounded-xl border py-3 outline-none transition text-sm",
              leftIcon ? "pl-10 pr-4" : "px-4",
              error ? "border-red-500 focus:ring-red-100" : "border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100",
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