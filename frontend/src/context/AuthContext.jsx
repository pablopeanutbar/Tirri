import { createContext, useContext, useState, useEffect } from "react";

export const AuthContext = createContext(null);

const MOCK_USERS = [
  {
    email: "hr@taskpilot.com",
    password: "password123",
    name: "Kartikeya",
    role: "hr",
    designation: "HR Manager",
  },
  {
    email: "employee@taskpilot.com",
    password: "password123",
    name: "John Doe",
    role: "employee",
    designation: "Software Engineer",
  },
];

// Load any previously registered users from localStorage
const storedRegistered = localStorage.getItem("taskpilot_registered_users");
if (storedRegistered) {
  try {
    const parsed = JSON.parse(storedRegistered);
    parsed.forEach((u) => {
      if (!MOCK_USERS.find((m) => m.email.toLowerCase() === u.email.toLowerCase())) {
        MOCK_USERS.push(u);
      }
    });
  } catch (e) {
    localStorage.removeItem("taskpilot_registered_users");
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("taskpilot_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem("taskpilot_user");
      }
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const foundUser = MOCK_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (foundUser) {
      const userSession = {
        email: foundUser.email,
        name: foundUser.name,
        role: foundUser.role,
        designation: foundUser.designation,
      };
      setUser(userSession);
      localStorage.setItem("taskpilot_user", JSON.stringify(userSession));
      return { success: true, user: userSession };
    }

    return { success: false, message: "Invalid email or password" };
  };

  const signup = (name, email, designation, password) => {
    // Check if email already exists
    const exists = MOCK_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );
    if (exists) {
      return { success: false, message: "An account with this email already exists" };
    }

    // Create new employee user
    const newUser = {
      email,
      password,
      name,
      role: "employee",
      designation,
    };

    // Add to in-memory array
    MOCK_USERS.push(newUser);

    // Persist registered users to localStorage
    const registered = JSON.parse(localStorage.getItem("taskpilot_registered_users") || "[]");
    registered.push(newUser);
    localStorage.setItem("taskpilot_registered_users", JSON.stringify(registered));

    // Auto-login the new user
    const userSession = {
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
      designation: newUser.designation,
    };
    setUser(userSession);
    localStorage.setItem("taskpilot_user", JSON.stringify(userSession));

    return { success: true, user: userSession };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("taskpilot_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}


