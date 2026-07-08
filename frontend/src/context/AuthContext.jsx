import { createContext, useState, useEffect } from "react";
import API from "../utils/api";

export const AuthContext = createContext(null);

const USER_SESSION_KEY = "tirri_user";
const TOKEN_KEY = "tirri_token";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session on mount
  useEffect(() => {
    const checkSession = async () => {
      const storedToken = localStorage.getItem(TOKEN_KEY);
      const storedUser = localStorage.getItem(USER_SESSION_KEY);

      if (storedToken && storedUser) {
        try {
          // Pre-populate with stored details for faster initial load
          setUser(JSON.parse(storedUser));
          
          // Verify with backend
          const res = await API.get("/api/auth/me");
          if (res.data.success && res.data.user) {
            setUser(res.data.user);
            localStorage.setItem(USER_SESSION_KEY, JSON.stringify(res.data.user));
          } else {
            logout();
          }
        } catch (err) {
          console.error("Session verification failed, logging out:", err);
          logout();
        }
      }
      setLoading(false);
    };

    checkSession();
  }, []);

  // ── HR Signup (Create Workspace) ──
  const signup = async (name, email, companyName, companyId, password) => {
    try {
      const res = await API.post("/api/auth/signup", {
        name,
        email,
        companyName,
        companyId,
        password,
      });

      if (res.data.success) {
        const { token, user: sessionUser, companyId: createdId } = res.data;
        localStorage.setItem(TOKEN_KEY, token);
        localStorage.setItem(USER_SESSION_KEY, JSON.stringify(sessionUser));
        setUser(sessionUser);
        return { success: true, user: sessionUser, companyId: createdId };
      } else {
        return { success: false, message: res.data.message || "Signup failed." };
      }
    } catch (err) {
      console.error("Signup error:", err);
      const errMsg = err.response?.data?.message || "Workspace initialization failed.";
      return { success: false, message: errMsg };
    }
  };

  // ── Login (HR or Employee) ──
  const login = async (email, password, companyId) => {
    try {
      const res = await API.post("/api/auth/login", {
        email,
        password,
        companyId,
      });

      if (res.data.success) {
        const { token, user: sessionUser } = res.data;
        localStorage.setItem(TOKEN_KEY, token);
        localStorage.setItem(USER_SESSION_KEY, JSON.stringify(sessionUser));
        setUser(sessionUser);
        return { success: true, user: sessionUser };
      } else {
        return { success: false, message: res.data.message || "Invalid credentials." };
      }
    } catch (err) {
      console.error("Login error:", err);
      const errMsg = err.response?.data?.message || "Invalid email, password, or company ID.";
      return { success: false, message: errMsg };
    }
  };

  // ── Register Employee (called from HR Employees page) ──
  const registerEmployee = async (email) => {
    try {
      const res = await API.post("/api/auth/register-employee", { email });
      if (res.data.success) {
        return { success: true, password: res.data.password };
      } else {
        return { success: false, message: res.data.message || "Failed to register credentials." };
      }
    } catch (err) {
      console.error("Register employee credentials error:", err);
      const errMsg = err.response?.data?.message || "Credentials registration failed.";
      return { success: false, message: errMsg };
    }
  };

  // ── Logout ──
  const logout = () => {
    setUser(null);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_SESSION_KEY);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        signup,
        logout,
        loading,
        registerEmployee,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
