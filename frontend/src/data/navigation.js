import {
  FiHome,
  FiFolder,
  FiUsers,
  FiCheckSquare,
  FiUser,
  FiLogOut,
  FiBarChart2,
} from "react-icons/fi";

export const navigation = {
  hr: [
    {
      label: "Dashboard",
      path: "/hr/dashboard",
      icon: FiHome,
    },
    {
      label: "Projects",
      path: "/hr/projects",
      icon: FiFolder,
    },
    {
      label: "Employees",
      path: "/hr/employees",
      icon: FiUsers,
    },
    {
      label: "Tasks",
      path: "/hr/tasks",
      icon: FiCheckSquare,
    },
    {
      label: "Reports",
      path: "/hr/reports",
      icon: FiBarChart2,
    },
    {
      label: "Profile",
      path: "/hr/profile",
      icon: FiUser,
    },
  ],

  employee: [
    {
      label: "Dashboard",
      path: "/employee/dashboard",
      icon: FiHome,
    },
    {
      label: "My Projects",
      path: "/employee/projects",
      icon: FiFolder,
    },
    {
      label: "My Tasks",
      path: "/employee/tasks",
      icon: FiCheckSquare,
    },
    {
      label: "Profile",
      path: "/employee/profile",
      icon: FiUser,
    },
  ],

  common: [
    {
      label: "Logout",
      path: "/login",
      icon: FiLogOut,
    },
  ],
};