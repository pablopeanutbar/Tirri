import { createContext, useState, useEffect } from "react";
import { useAuth } from "../hooks";
import API from "../utils/api";

export const DataContext = createContext(null);

export function DataProvider({ children }) {
  const { user } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  const companyId = user?.companyId || "";

  // Load company-scoped data from Backend API on mount/user change
  useEffect(() => {
    if (!companyId) {
      setEmployees([]);
      setProjects([]);
      setTasks([]);
      return;
    }

    const fetchWorkspaceData = async () => {
      try {
        const [empRes, projRes, taskRes] = await Promise.all([
          API.get("/api/employees"),
          API.get("/api/projects"),
          API.get("/api/tasks"),
        ]);

        if (empRes.data.success) {
          setEmployees(empRes.data.data);
        }
        if (projRes.data.success) {
          setProjects(projRes.data.data);
        }
        if (taskRes.data.success) {
          setTasks(taskRes.data.data);
        }
      } catch (err) {
        console.error("Failed to load workspace data from API:", err);
      }
    };

    fetchWorkspaceData();
  }, [companyId]);

  // Employees CRUD
  const addEmployee = async (employee) => {
    try {
      const res = await API.post("/api/employees", employee);
      if (res.data.success) {
        setEmployees((prev) => [...prev, res.data.data]);
        return { success: true, data: res.data.data };
      }
      return { success: false, message: "Failed to create employee profile." };
    } catch (err) {
      console.error("Add employee error:", err);
      return {
        success: false,
        message: err.response?.data?.message || "Failed to add employee profile.",
      };
    }
  };

  const updateEmployee = async (id, updatedFields) => {
    try {
      const res = await API.put(`/api/employees/${id}`, updatedFields);
      if (res.data.success) {
        setEmployees((prev) =>
          prev.map((emp) => (emp.id === id ? res.data.data : emp))
        );
        return { success: true };
      }
      return { success: false, message: "Failed to update employee profile." };
    } catch (err) {
      console.error("Update employee error:", err);
      return {
        success: false,
        message: err.response?.data?.message || "Failed to update employee profile.",
      };
    }
  };

  const deleteEmployee = async (id) => {
    try {
      const res = await API.delete(`/api/employees/${id}`);
      if (res.data.success) {
        setEmployees((prev) => prev.filter((emp) => emp.id !== id));
        // Reflect backend cascade deletion locally
        setProjects((prev) =>
          prev.map((proj) => ({
            ...proj,
            assignedEmployees: proj.assignedEmployees.filter((eId) => eId !== id),
          }))
        );
        setTasks((prev) =>
          prev.map((t) => (t.assignedTo === id ? { ...t, assignedTo: "" } : t))
        );
        return { success: true };
      }
      return { success: false, message: "Failed to delete employee profile." };
    } catch (err) {
      console.error("Delete employee error:", err);
      return {
        success: false,
        message: err.response?.data?.message || "Failed to delete employee profile.",
      };
    }
  };

  // Projects CRUD
  const addProject = async (project) => {
    try {
      const res = await API.post("/api/projects", project);
      if (res.data.success) {
        setProjects((prev) => [...prev, res.data.data]);
        return { success: true, data: res.data.data };
      }
      return { success: false, message: "Failed to create project." };
    } catch (err) {
      console.error("Add project error:", err);
      return {
        success: false,
        message: err.response?.data?.message || "Failed to create project.",
      };
    }
  };

  const updateProject = async (id, updatedFields) => {
    try {
      const res = await API.put(`/api/projects/${id}`, updatedFields);
      if (res.data.success) {
        setProjects((prev) =>
          prev.map((proj) => (proj.id === id ? res.data.data : proj))
        );
        return { success: true };
      }
      return { success: false, message: "Failed to update project." };
    } catch (err) {
      console.error("Update project error:", err);
      return {
        success: false,
        message: err.response?.data?.message || "Failed to update project.",
      };
    }
  };

  const deleteProject = async (id) => {
    try {
      const res = await API.delete(`/api/projects/${id}`);
      if (res.data.success) {
        setProjects((prev) => prev.filter((proj) => proj.id !== id));
        setTasks((prev) => prev.filter((t) => t.projectId !== id));
        return { success: true };
      }
      return { success: false, message: "Failed to delete project." };
    } catch (err) {
      console.error("Delete project error:", err);
      return {
        success: false,
        message: err.response?.data?.message || "Failed to delete project.",
      };
    }
  };

  // Tasks CRUD
  const addTask = async (task) => {
    try {
      const res = await API.post("/api/tasks", task);
      if (res.data.success) {
        setTasks((prev) => [...prev, res.data.data]);
        return { success: true, data: res.data.data };
      }
      return { success: false, message: "Failed to create task." };
    } catch (err) {
      console.error("Add task error:", err);
      return {
        success: false,
        message: err.response?.data?.message || "Failed to create task.",
      };
    }
  };

  const updateTask = async (id, updatedFields) => {
    try {
      const res = await API.put(`/api/tasks/${id}`, updatedFields);
      if (res.data.success) {
        setTasks((prev) =>
          prev.map((task) => (task.id === id ? res.data.data : task))
        );
        return { success: true };
      }
      return { success: false, message: "Failed to update task." };
    } catch (err) {
      console.error("Update task error:", err);
      return {
        success: false,
        message: err.response?.data?.message || "Failed to update task.",
      };
    }
  };

  const deleteTask = async (id) => {
    try {
      const res = await API.delete(`/api/tasks/${id}`);
      if (res.data.success) {
        setTasks((prev) => prev.filter((task) => task.id !== id));
        return { success: true };
      }
      return { success: false, message: "Failed to delete task." };
    } catch (err) {
      console.error("Delete task error:", err);
      return {
        success: false,
        message: err.response?.data?.message || "Failed to delete task.",
      };
    }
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
