import { createContext, useContext, useState, useEffect } from "react";

export const AuthContext = createContext(null);

const MOCK_USERS = [
  {
    email: "hr@tirri.com",
    password: "password123",
    name: "Kartikeya",
    role: "hr",
    designation: "HR Manager",
  },
  {
    email: "employee@tirri.com",
    password: "password123",
    name: "John Doe",
    role: "employee",
    designation: "Software Engineer",
  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("tirri_user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem("tirri_user");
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
      localStorage.setItem("tirri_user", JSON.stringify(userSession));
      return { success: true, user: userSession };
    }

    return { success: false, message: "Invalid email or password" };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("tirri_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}


