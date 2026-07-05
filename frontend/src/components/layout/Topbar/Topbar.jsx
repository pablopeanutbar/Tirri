import {
  FiBell,
  FiChevronDown,
  FiMenu,
  FiSearch,
} from "react-icons/fi";
import Input from "../../ui/Input/Input";
import { useAuth } from "../../../hooks";

function Topbar() {
  const { user } = useAuth();

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "TP";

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

        <button className="flex items-center gap-3 rounded-xl p-2 transition hover:bg-gray-100">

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

      </div>

    </header>
  );
}

export default Topbar;