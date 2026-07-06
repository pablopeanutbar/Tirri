import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiBell,
  FiChevronDown,
  FiMenu,
  FiSearch,
  FiUser,
  FiLogOut,
} from "react-icons/fi";
import Input from "../../ui/Input/Input";
import { useAuth } from "../../../hooks";

function Topbar() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "TP";

  // Handle click outside to close dropdown
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-40 flex h-20 items-center justify-between border-b bg-white px-8">

      {/* Left Side */}

      <div className="flex items-center gap-4">

        <button className="rounded-lg p-2 hover:bg-gray-100 lg:hidden">
          <FiMenu size={22} />
        </button>

        <div className="relative hidden md:block">
          <Input
            placeholder="Search..."
            leftIcon={<FiSearch />}
          />
        </div>

      </div>

      {/* Right Side */}

      <div className="flex items-center gap-5">

        <button className="relative rounded-xl p-3 transition hover:bg-gray-100">
          <FiBell size={22} />
          <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500"></span>
        </button>

        {/* Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-gray-100 cursor-pointer"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
              {initials}
            </div>

            <div className="hidden text-left md:block">
              <h3 className="text-sm font-semibold">
                {user?.name || "Guest"}
              </h3>
              <p className="text-xs text-gray-500">
                {user?.designation || "User"}
              </p>
            </div>

            <FiChevronDown className="hidden md:block" />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-100 bg-white p-2 shadow-lg animate-fade-in z-50">
              <div className="border-b border-slate-50 px-3 py-2 pb-3">
                <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Company ID</p>
                <p className="text-sm font-bold text-blue-600 mt-0.5">{user?.companyId || "N/A"}</p>
              </div>
              
              <div className="py-1">
                <Link
                  to={user?.role === "hr" ? "/hr/profile" : "/employee/profile"}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 transition"
                >
                  <FiUser size={16} />
                  <span>My Profile</span>
                </Link>
                
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition cursor-pointer text-left"
                >
                  <FiLogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

    </header>
  );
}

export default Topbar;