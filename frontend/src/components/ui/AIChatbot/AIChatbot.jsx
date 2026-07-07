import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiSend,
  FiCpu,
  FiMessageSquare,
  FiChevronDown,
  FiZap,
} from "react-icons/fi";
import { useAuth } from "../../../hooks";

/* ─── Suggested Prompts per Role ─── */
const HR_SUGGESTIONS = [
  "How many employees are needed for Project Alpha?",
  "Estimate the budget for a 3-month sprint",
  "What tasks should I assign for the new module?",
  "Summarize current project timelines",
];

const EMPLOYEE_SUGGESTIONS = [
  "Break down my current task into sub-tasks",
  "How should I approach this bug fix?",
  "Estimate time for my assigned tasks",
  "What tools should I use for this feature?",
];

/* ─── Typing Indicator ─── */
function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3">
      <div className="flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="block h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: "#71717A" }}
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.85, 1, 0.85] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      <span className="text-[10px] text-zinc-500 ml-1.5 font-mono">
        tiRRi AI is thinking...
      </span>
    </div>
  );
}

/* ─── Message Bubble ─── */
function MessageBubble({ message, isLast }) {
  const isUser = message.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3`}
    >
      {/* AI avatar */}
      {!isUser && (
        <div
          className="flex-shrink-0 h-7 w-7 rounded-lg flex items-center justify-center mr-2.5 mt-0.5"
          style={{
            background: "linear-gradient(135deg, #27272A 0%, #18181B 100%)",
            border: "1px solid #3f3f46",
          }}
        >
          <FiCpu size={13} className="text-zinc-300" />
        </div>
      )}

      <div
        className={`relative max-w-[80%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed ${
          isUser ? "rounded-br-md" : "rounded-bl-md"
        }`}
        style={
          isUser
            ? {
                background: "linear-gradient(135deg, #FFFFFF 0%, #E4E4E7 100%)",
                color: "#09090B",
              }
            : {
                background: "#18181B",
                border: "1px solid #27272A",
                color: "#E4E4E7",
              }
        }
      >
        {message.content}
      </div>
    </motion.div>
  );
}

/* ─── Main Chatbot Panel ─── */
function AIChatbot({ isOpen, onClose }) {
  const { user } = useAuth();
  const role = user?.role || "hr";
  const suggestions = role === "hr" ? HR_SUGGESTIONS : EMPLOYEE_SUGGESTIONS;

  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showScrollBtn, setShowScrollBtn] = useState(false);

  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);
  const inputRef = useRef(null);

  // Generate initial greeting based on role
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const greeting =
        role === "hr"
          ? `Welcome, ${user?.name || "Manager"}. I'm tiRRi AI — your project intelligence assistant. I can help you estimate resources, plan budgets, break down tasks, and optimize team allocation. What would you like to analyze?`
          : `Hey ${user?.name || "there"}! I'm tiRRi AI — your task assistant. I can help you break down tasks, estimate timelines, suggest approaches, and keep you on track. How can I help you today?`;

      setMessages([{ id: "greeting", role: "ai", content: greeting }]);
    }
  }, [isOpen]);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [isOpen]);

  // Detect scroll position for "scroll to bottom" button
  const handleScroll = () => {
    if (!chatContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current;
    setShowScrollBtn(scrollHeight - scrollTop - clientHeight > 80);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Simulate AI response (UI-only for now)
  const simulateAIResponse = (userMessage) => {
    setIsTyping(true);

    setTimeout(() => {
      const responses = [
        "I'm analyzing your request. Once my backend is connected, I'll provide detailed resource estimates, task breakdowns, and timeline projections for this.",
        "Great question! When fully integrated, I'll be able to pull real-time data from your projects and tasks to give you precise recommendations.",
        "I've noted your request. In the full version, I'll cross-reference employee availability, skill matrices, and project deadlines to provide actionable insights.",
        "That's a complex query — exactly what I'm designed for. Once connected to the project database, I'll provide comprehensive analysis with charts and breakdowns.",
      ];

      const randomResponse =
        responses[Math.floor(Math.random() * responses.length)];

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: "ai",
          content: randomResponse,
        },
      ]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const handleSend = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    simulateAIResponse(trimmed);
  };

  const handleSuggestionClick = (text) => {
    const userMsg = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
    };
    setMessages((prev) => [...prev, userMsg]);
    simulateAIResponse(text);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Show suggestions only when there's just the greeting
  const showSuggestions = messages.length <= 1;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-24 right-6 z-50 flex flex-col"
          style={{
            width: "420px",
            height: "600px",
            maxHeight: "calc(100vh - 140px)",
            borderRadius: "20px",
            background: "#0A0A0C",
            border: "1px solid #27272A",
            boxShadow:
              "0 0 0 1px rgba(255,255,255,0.03), 0 24px 80px -12px rgba(0,0,0,0.8), 0 0 60px -20px rgba(0,0,0,0.5)",
          }}
        >
          {/* ── Header ── */}
          <div
            className="flex items-center justify-between px-5 py-4 flex-shrink-0"
            style={{ borderBottom: "1px solid #27272A" }}
          >
            <div className="flex items-center gap-3">
              <div
                className="h-9 w-9 rounded-xl flex items-center justify-center relative"
                style={{
                  background:
                    "linear-gradient(135deg, #18181B 0%, #27272A 100%)",
                  border: "1px solid #3f3f46",
                }}
              >
                <FiZap size={16} className="text-white" />
                {/* Pulse dot */}
                <span
                  className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full"
                  style={{
                    background: "#22c55e",
                    boxShadow: "0 0 8px rgba(34,197,94,0.5)",
                  }}
                >
                  <span
                    className="absolute inset-0 rounded-full animate-ping"
                    style={{
                      background: "#22c55e",
                      opacity: 0.5,
                    }}
                  />
                </span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-white leading-tight tracking-tight">
                  tiRRi AI
                </h3>
                <span
                  className="font-mono text-[9px] font-semibold uppercase tracking-wider"
                  style={{ color: "#22c55e" }}
                >
                  Online
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="h-8 w-8 rounded-lg flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all duration-200 cursor-pointer"
              style={{ border: "1px solid transparent" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#3f3f46";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "transparent";
              }}
            >
              <FiX size={16} />
            </button>
          </div>

          {/* ── Messages Area ── */}
          <div
            ref={chatContainerRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto px-5 py-4 relative"
            style={{
              scrollbarWidth: "thin",
              scrollbarColor: "#27272A transparent",
            }}
          >
            {messages.map((msg, i) => (
              <MessageBubble
                key={msg.id}
                message={msg}
                isLast={i === messages.length - 1}
              />
            ))}

            {isTyping && <TypingIndicator />}

            {/* ── Suggested Prompts ── */}
            {showSuggestions && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="mt-4 space-y-2"
              >
                <span
                  className="font-mono text-[9px] font-semibold uppercase tracking-wider block mb-2.5"
                  style={{ color: "#71717A" }}
                >
                  Suggested Prompts
                </span>
                {suggestions.map((text, i) => (
                  <motion.button
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: 0.4 + i * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={() => handleSuggestionClick(text)}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl text-[12px] text-zinc-300 transition-all duration-200 cursor-pointer flex items-start gap-2.5 group"
                    style={{
                      background: "#18181B",
                      border: "1px solid #27272A",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#3f3f46";
                      e.currentTarget.style.background = "#1f1f23";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#27272A";
                      e.currentTarget.style.background = "#18181B";
                    }}
                  >
                    <FiMessageSquare
                      size={13}
                      className="text-zinc-500 mt-0.5 flex-shrink-0 group-hover:text-zinc-300 transition-colors"
                    />
                    <span className="leading-snug">{text}</span>
                  </motion.button>
                ))}
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* ── Scroll to Bottom ── */}
          <AnimatePresence>
            {showScrollBtn && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={scrollToBottom}
                className="absolute bottom-[76px] left-1/2 -translate-x-1/2 h-7 w-7 rounded-full flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer z-10"
                style={{
                  background: "#18181B",
                  border: "1px solid #27272A",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
                }}
              >
                <FiChevronDown size={14} />
              </motion.button>
            )}
          </AnimatePresence>

          {/* ── Input Area ── */}
          <div
            className="flex-shrink-0 px-4 py-3"
            style={{ borderTop: "1px solid #27272A" }}
          >
            <div
              className="flex items-center gap-2 rounded-xl px-4 py-1"
              style={{
                background: "#18181B",
                border: "1px solid #27272A",
              }}
            >
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={
                  role === "hr"
                    ? "Ask about resources, budgets, tasks..."
                    : "Ask about your tasks, approach..."
                }
                className="flex-1 bg-transparent text-[13px] text-white placeholder-zinc-500 outline-none py-2.5"
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className="h-8 w-8 rounded-lg flex items-center justify-center transition-all duration-200 flex-shrink-0 cursor-pointer"
                style={{
                  background: inputValue.trim() ? "#FFFFFF" : "#27272A",
                  color: inputValue.trim() ? "#09090B" : "#52525B",
                }}
              >
                <FiSend size={14} />
              </button>
            </div>

            <p
              className="text-center mt-2 font-mono text-[9px]"
              style={{ color: "#3f3f46" }}
            >
              tiRRi AI may produce inaccurate information
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default AIChatbot;
