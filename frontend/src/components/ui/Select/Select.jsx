import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";
import clsx from "clsx";

function Select({
  label,
  value,
  onChange,
  options = [],
  placeholder = "Select option",
  disabled = false,
  className = "",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className={clsx("space-y-1.5 w-full relative", className)} ref={dropdownRef}>
      {label && (
        <label className="font-mono-label text-[10px]" style={{ color: "#71717A" }}>
          {label}
        </label>
      )}
      <div className="relative">
        <button
          type="button"
          disabled={disabled}
          onClick={() => setIsOpen(!isOpen)}
          className={clsx(
            "w-full rounded-xl border py-2.5 px-4 text-left text-white text-sm flex items-center justify-between outline-none transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed",
            isOpen ? "border-zinc-400 bg-[#0A0A0C]" : "border-[#27272A] bg-[#0A0A0C]"
          )}
        >
          <span className={clsx(!selectedOption && "text-zinc-500", "truncate pr-2")}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <FiChevronDown
            className={clsx(
              "text-zinc-400 transition-transform duration-200 shrink-0",
              isOpen && "transform rotate-180"
            )}
            size={14}
          />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -4, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.98 }}
              transition={{ duration: 0.12, ease: "easeOut" }}
              className="absolute left-0 mt-1.5 w-full max-h-48 overflow-y-auto rounded-xl border p-1 shadow-2xl z-50 scrollbar-none"
              style={{
                backgroundColor: "#18181B",
                borderColor: "#27272A",
              }}
            >
              {options.length === 0 ? (
                <div className="px-3 py-2 text-xs text-zinc-500 italic">No options available</div>
              ) : (
                options.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      onChange(opt.value);
                      setIsOpen(false);
                    }}
                    className={clsx(
                      "w-full text-left rounded-lg px-3 py-2 text-xs text-zinc-300 hover:bg-[#0A0A0C] hover:text-white transition duration-150 cursor-pointer truncate",
                      opt.value === value && "bg-[#0A0A0C] text-white font-semibold"
                    )}
                  >
                    {opt.label}
                  </button>
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default Select;
