import clsx from "clsx";

function Button({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  disabled = false,
  onClick,
  className = "",
}) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 text-sm";
  
  const variants = {
    primary:
      "bg-white text-[#0A0A0C] hover:bg-zinc-200",

    secondary:
      "bg-[#18181B] text-white border border-[#27272A] hover:border-zinc-500",

    outline:
      "border border-[#27272A] bg-transparent text-zinc-400 hover:text-white hover:bg-[#18181B] hover:border-zinc-600",

    danger:
      "bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20",
  };

  const sizes = {
    sm: "px-3.5 py-1.5 text-xs",

    md: "px-5 py-2.5",

    lg: "px-6 py-3 text-base",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={clsx(
        baseClasses,
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </button>
  );
}

export default Button;