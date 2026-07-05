import clsx from "clsx";
function Input({
  label,
  error,
  className = "",
  ...props
}) {
  return (
    <div className="space-y-2">

      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <input
        {...props}
        className={clsx(
            "w-full rounded-xl border px-4 py-3 outline-none transition",
            "focus:border-blue-500 focus:ring-2 focus:ring-blue-200",
            error && "border-red-500",
            className
        )}
      />

      {error && (
        <p className="text-sm text-red-500">
          {error}
        </p>
      )}

    </div>
  );
}

export default Input;