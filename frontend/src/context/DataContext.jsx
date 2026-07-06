import { createContext, useState, useEffect } from "react";
import { INITIAL_EMPLOYEES, INITIAL_PROJECTS, INITIAL_TASKS } from "../data/mockData";
import { useAuth } from "../hooks";

export const DataContext = createContext(null);

// Demo company ID — matches the seeded HR account in AuthContext
const DEMO_COMPANY_ID = "TIRRI";

export function DataProvider({ children }) {
  const { user } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  const companyId = user?.companyId || "";

  // Load company-scoped data from localStorage
  useEffect(() => {
    if (!companyId) {
      setEmployees([]);
      setProjects([]);
      setTasks([]);
      return;
    }

    const empKey = `tp_employees_${companyId}`;
    const projKey = `tp_projects_${companyId}`;
    const taskKey = `tp_tasks_${companyId}`;

    const storedEmployees = localStorage.getItem(empKey);
    const storedProjects = localStorage.getItem(projKey);
    const storedTasks = localStorage.getItem(taskKey);

    // For the demo company, seed initial data if nothing is stored
    if (companyId === DEMO_COMPANY_ID) {
      if (storedEmployees) setEmployees(JSON.parse(storedEmployees));
      else {
        setEmployees(INITIAL_EMPLOYEES);
        localStorage.setItem(empKey, JSON.stringify(INITIAL_EMPLOYEES));
      }

      if (storedProjects) setProjects(JSON.parse(storedProjects));
      else {
        setProjects(INITIAL_PROJECTS);
        localStorage.setItem(projKey, JSON.stringify(INITIAL_PROJECTS));
      }

      if (storedTasks) setTasks(JSON.parse(storedTasks));
      else {
        setTasks(INITIAL_TASKS);
        localStorage.setItem(taskKey, JSON.stringify(INITIAL_TASKS));
      }
    } else {
      // Non-demo companies start with empty data or load existing
      setEmployees(storedEmployees ? JSON.parse(storedEmployees) : []);
      setProjects(storedProjects ? JSON.parse(storedProjects) : []);
      setTasks(storedTasks ? JSON.parse(storedTasks) : []);
    }
  }, [companyId]);

  // Sync utilities — scoped to current company
  const saveEmployees = (data) => {
    setEmployees(data);
    if (companyId) {
      localStorage.setItem(`tp_employees_${companyId}`, JSON.stringify(data));
    }
  };

  const saveProjects = (data) => {
    setProjects(data);
    if (companyId) {
      localStorage.setItem(`tp_projects_${companyId}`, JSON.stringify(data));
    }
  };

  const saveTasks = (data) => {
    setTasks(data);
    if (companyId) {
      localStorage.setItem(`tp_tasks_${companyId}`, JSON.stringify(data));
    }
  };

  // Employees CRUD
  const addEmployee = (employee) => {
    const newEmp = {
      ...employee,
      id: `emp-${Date.now()}`,
      role: "employee",
      status: "Active",
      companyId,
    };
    saveEmployees([...employees, newEmp]);
  };

  const updateEmployee = (id, updatedFields) => {
    const updated = employees.map((emp) =>
      emp.id === id ? { ...emp, ...updatedFields } : emp
    );
    saveEmployees(updated);
  };

  const deleteEmployee = (id) => {
    saveEmployees(employees.filter((emp) => emp.id !== id));
    // Also remove from assigned projects
    const updatedProjects = projects.map((proj) => ({
      ...proj,
      assignedEmployees: proj.assignedEmployees.filter((eId) => eId !== id),
    }));
    saveProjects(updatedProjects);
    // Unassign or delete tasks
    const updatedTasks = tasks.map((t) =>
      t.assignedTo === id ? { ...t, assignedTo: "" } : t
    );
    saveTasks(updatedTasks);
  };

  // Projects CRUD
  const addProject = (project) => {
    const newProj = {
      ...project,
      id: `proj-${Date.now()}`,
      status: project.status || "Planning",
      assignedEmployees: project.assignedEmployees || [],
      companyId,
    };
    saveProjects([...projects, newProj]);
  };

  const updateProject = (id, updatedFields) => {
    const updated = projects.map((proj) =>
      proj.id === id ? { ...proj, ...updatedFields } : proj
    );
    saveProjects(updated);
  };

  const deleteProject = (id) => {
    saveProjects(projects.filter((proj) => proj.id !== id));
    // Delete associated tasks
    saveTasks(tasks.filter((t) => t.projectId !== id));
  };

  // Tasks CRUD
  const addTask = (task) => {
    const newTask = {
      ...task,
      id: `task-${Date.now()}`,
      status: task.status || "Pending",
      companyId,
    };
    saveTasks([...tasks, newTask]);
  };

  const updateTask = (id, updatedFields) => {
    const updated = tasks.map((task) =>
      task.id === id ? { ...task, ...updatedFields } : task
    );
    saveTasks(updated);
  };

  const deleteTask = (id) => {
    saveTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <DataContext.Provider
      value={{
        employees,
        projects,
        tasks,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        addProject,
        updateProject,
        deleteProject,
        addTask,
        updateTask,
        deleteTask,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}
