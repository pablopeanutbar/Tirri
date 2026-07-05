import { NavLink } from "react-router-dom";
import { navigation } from "../../../data/navigation";
import { useAuth } from "../../../hooks";

function Sidebar({ role = "hr" }) {
  const menuItems = navigation[role];
  const commonItems = navigation.common;
  const { logout } = useAuth();

  return (
    <aside className="flex h-screen w-72 flex-col border-r bg-white">

      {/* Logo */}

      <div className="border-b p-6">
        <h1 className="text-2xl font-bold text-blue-600">
          TaskPilot
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Project Management
        </p>
      </div>

      {/* Main Menu */}

      <nav className="flex-1 p-4">

        {menuItems.map((item) => {

          const Icon = item.icon;

          return (

            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `
                mb-2
                flex
                items-center
                gap-3
                rounded-xl
                px-4
                py-3
                transition

                ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100"
                }
                `
              }
            >
              <Icon size={20} />

              <span>{item.label}</span>

            </NavLink>

          );

        })}

      </nav>

      {/* Bottom Menu */}

      <div className="border-t p-4">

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
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-red-500 transition hover:bg-red-50"
            >
              <Icon size={20} />

              {item.label}

            </NavLink>

          );

        })}

      </div>

    </aside>
  );
}

export default Sidebar;