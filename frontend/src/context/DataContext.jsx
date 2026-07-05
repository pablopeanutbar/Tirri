import { createContext, useContext, useState, useEffect } from "react";
import { INITIAL_EMPLOYEES, INITIAL_PROJECTS, INITIAL_TASKS } from "../data/mockData";

export const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  // Load from localStorage or set initials
  useEffect(() => {
    const storedEmployees = localStorage.getItem("tp_employees");
    const storedProjects = localStorage.getItem("tp_projects");
    const storedTasks = localStorage.getItem("tp_tasks");

    if (storedEmployees) setEmployees(JSON.parse(storedEmployees));
    else {
      setEmployees(INITIAL_EMPLOYEES);
      localStorage.setItem("tp_employees", JSON.stringify(INITIAL_EMPLOYEES));
    }

    if (storedProjects) setProjects(JSON.parse(storedProjects));
    else {
      setProjects(INITIAL_PROJECTS);
      localStorage.setItem("tp_projects", JSON.stringify(INITIAL_PROJECTS));
    }

    if (storedTasks) setTasks(JSON.parse(storedTasks));
    else {
      setTasks(INITIAL_TASKS);
      localStorage.setItem("tp_tasks", JSON.stringify(INITIAL_TASKS));
    }
  }, []);

  // Sync utilities
  const saveEmployees = (data) => {
    setEmployees(data);
    localStorage.setItem("tp_employees", JSON.stringify(data));
  };

  const saveProjects = (data) => {
    setProjects(data);
    localStorage.setItem("tp_projects", JSON.stringify(data));
  };

  const saveTasks = (data) => {
    setTasks(data);
    localStorage.setItem("tp_tasks", JSON.stringify(data));
  };

  // Employees CRUD
  const addEmployee = (employee) => {
    const newEmp = {
      ...employee,
      id: `emp-${Date.now()}`,
      role: "employee",
      status: "Active",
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


