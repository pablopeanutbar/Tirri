import { useState, useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { navigation } from "../../../data/navigation";
import { useAuth } from "../../../hooks";

function Sidebar({ role = "hr" }) {
  const menuItems = navigation[role];
  const commonItems = navigation.common;
  const { logout } = useAuth();
  const navRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const handleScroll = () => {
      setIsScrolled(nav.scrollTop > 5);
    };

    nav.addEventListener("scroll", handleScroll, { passive: true });
    return () => nav.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <aside
      className="flex h-screen w-72 flex-col fixed left-0 top-0 z-20"
      style={{
        backgroundColor: "#0A0A0C",
        borderRight: "1px solid #27272A",
      }}
    >
      {/* Logo (Header) */}
      <div
        className="p-6 flex flex-col gap-2 relative z-10 transition-shadow duration-300"
        style={{
          boxShadow: isScrolled ? "0 12px 24px -10px rgba(0, 0, 0, 0.8)" : "none",
        }}
      >
        <div className="flex items-center gap-2.5">
          <img
            src="/tirri.png"
            alt="tiRRi Logo"
            className="h-8 w-auto object-contain rounded"
            style={{
              background: "#18181B",
              border: "1px solid #27272A",
              padding: "2px",
            }}
          />
          <h1 className="text-xl font-bold tracking-tight text-white">
            tiRRi
          </h1>
        </div>
        <p className="font-mono-label text-[10px]" style={{ color: "#71717A" }}>
          Project Intelligence
        </p>
      </div>

      {/* Main Menu */}
      <nav
        ref={navRef}
        className="flex-1 p-4 space-y-1 overflow-y-auto"
      >
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "text-white"
                    : "text-zinc-400 hover:text-white"
                }`
              }
              style={({ isActive }) => ({
                background: isActive ? "#18181B" : "transparent",
                border: isActive ? "1px solid #27272A" : "1px solid transparent",
              })}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Menu */}
      <div className="p-4 bg-transparent">
        {commonItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => {
                if (item.label === "Logout") {
                  logout();
                }
              }}
              className="flex items-center gap-3 rounded px-4 py-2.5 text-sm font-medium transition-all duration-200"
              style={{
                color: "#ef4444",
                background: "transparent",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(239, 68, 68, 0.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
              }}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </aside>
  );
}

export default Sidebar;