import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiZap, FiX } from "react-icons/fi";
import AIChatbot from "../AIChatbot/AIChatbot";

function AIChatButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Chatbot Panel */}
      <AIChatbot isOpen={isOpen} onClose={() => setIsOpen(false)} />

      {/* Floating Action Button */}
      <motion.button
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-2xl flex items-center justify-center cursor-pointer"
        style={{
          background: isOpen
            ? "#18181B"
            : "linear-gradient(135deg, #FFFFFF 0%, #D4D4D8 100%)",
          border: isOpen ? "1px solid #3f3f46" : "none",
          boxShadow: isOpen
            ? "0 8px 32px rgba(0,0,0,0.4)"
            : "0 8px 32px rgba(255,255,255,0.15), 0 0 0 1px rgba(255,255,255,0.1)",
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.2 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              <FiX size={22} className="text-zinc-300" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ opacity: 0, rotate: 90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: -90 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <FiZap size={22} className="text-zinc-900" />
              {/* Notification dot */}
              <span
                className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full"
                style={{
                  background: "#22c55e",
                  boxShadow: "0 0 6px rgba(34,197,94,0.5)",
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}

export default AIChatButton;
