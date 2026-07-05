export const INITIAL_EMPLOYEES = [
  {
    id: "emp-1",
    name: "John Doe",
    email: "employee@taskpilot.com",
    role: "employee",
    designation: "Software Engineer",
    department: "Engineering",
    status: "Active",
  },
  {
    id: "emp-2",
    name: "Jane Smith",
    email: "jane@taskpilot.com",
    role: "employee",
    designation: "UX Designer",
    department: "Design",
    status: "Active",
  },
  {
    id: "emp-3",
    name: "Bob Johnson",
    email: "bob@taskpilot.com",
    role: "employee",
    designation: "QA Engineer",
    department: "Quality Assurance",
    status: "Active",
  },
];

export const INITIAL_PROJECTS = [
  {
    id: "proj-1",
    name: "TaskPilot Redesign",
    description: "Rebuilding the core TaskPilot UI with premium aesthetics and responsive design.",
    status: "In Progress",
    deadline: "2026-08-30",
    budget: "15000",
    assignedEmployees: ["emp-1", "emp-2"],
  },
  {
    id: "proj-2",
    name: "Customer Portal Mobile App",
    description: "Developing React Native mobile client for customers to check order statuses.",
    status: "Planning",
    deadline: "2026-10-15",
    budget: "30000",
    assignedEmployees: ["emp-1", "emp-3"],
  },
];

export const INITIAL_TASKS = [
  {
    id: "task-1",
    projectId: "proj-1",
    title: "Setup Vite + React Skeleton",
    description: "Initialize the project, install dependencies and setup Tailwind CSS.",
    assignedTo: "emp-1",
    deadline: "2026-07-15",
    status: "Completed",
    priority: "High",
  },
  {
    id: "task-2",
    projectId: "proj-1",
    title: "Create UI Mockups in Figma",
    description: "Design mockups for landing page, dashboards, and settings pages.",
    assignedTo: "emp-2",
    deadline: "2026-07-20",
    status: "In Progress",
    priority: "Medium",
  },
  {
    id: "task-3",
    projectId: "proj-2",
    title: "Write Backend REST API Specs",
    description: "Define endpoints, payloads and response codes for customer portal.",
    assignedTo: "emp-1",
    deadline: "2026-08-01",
    status: "Pending",
    priority: "High",
  },
];
