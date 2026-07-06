import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext(null);

// ── Helper: generate a random password for employees ──
function generatePassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  const special = "@#$!";
  let pass = "";
  for (let i = 0; i < 7; i++) {
    pass += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  pass += special.charAt(Math.floor(Math.random() * special.length));
  return pass;
}

// ── LocalStorage keys ──
const COMPANIES_KEY = "tirri_companies";
const EMPLOYEE_CREDS_KEY = "tirri_employee_creds";
const USER_SESSION_KEY = "tirri_user";

// ── Load persisted data ──
function loadCompanies() {
  try {
    return JSON.parse(localStorage.getItem(COMPANIES_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveCompanies(companies) {
  localStorage.setItem(COMPANIES_KEY, JSON.stringify(companies));
}

function loadEmployeeCreds() {
  try {
    return JSON.parse(localStorage.getItem(EMPLOYEE_CREDS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveEmployeeCreds(creds) {
  localStorage.setItem(EMPLOYEE_CREDS_KEY, JSON.stringify(creds));
}

// ── Seed default demo company if none exist ──
function seedDefaults() {
  const companies = loadCompanies();
  const demoExists = companies.find((c) => c.companyId.toUpperCase() === "TIRRI");
  if (!demoExists) {
    companies.push({
      companyId: "TIRRI",
      companyName: "tiRRi Technologies",
      name: "Kartikeya",
      email: "hr@tirri.com",
      password: "password123",
      role: "hr",
      designation: "HR Manager",
    });
    saveCompanies(companies);
  }

  const creds = loadEmployeeCreds();
  const demoEmpExists = creds.find(
    (c) => c.email.toLowerCase() === "employee@tirri.com"
  );
  if (!demoEmpExists) {
    creds.push({
      email: "employee@tirri.com",
      password: "password123",
      companyId: "TIRRI",
    });
    saveEmployeeCreds(creds);
  }
}

seedDefaults();

// ── AuthProvider ──
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session on mount
  useEffect(() => {
    const stored = localStorage.getItem(USER_SESSION_KEY);
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem(USER_SESSION_KEY);
      }
    }
    setLoading(false);
  }, []);

  // ── HR Signup (Create Workspace) ──
  const signup = (name, email, companyName, companyId, password) => {
    const companies = loadCompanies();

    // Check duplicate company ID
    const idExists = companies.find(
      (c) => c.companyId.toUpperCase() === companyId.toUpperCase()
    );
    if (idExists) {
      return { success: false, message: "This Company ID is already taken. Choose a different one." };
    }

    // Check duplicate email
    const emailExists = companies.find(
      (c) => c.email.toLowerCase() === email.toLowerCase()
    );
    if (emailExists) {
      return { success: false, message: "An account with this email already exists." };
    }

    // Create company/HR entry
    const hrUser = {
      companyId: companyId.toUpperCase(),
      companyName,
      name,
      email,
      password,
      role: "hr",
      designation: "HR Manager",
    };

    companies.push(hrUser);
    saveCompanies(companies);

    // Auto-login
    const session = {
      email: hrUser.email,
      name: hrUser.name,
      role: hrUser.role,
      designation: hrUser.designation,
      companyId: hrUser.companyId,
      companyName: hrUser.companyName,
    };
    setUser(session);
    localStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));

    return { success: true, user: session, companyId: hrUser.companyId };
  };

  // ── Login (HR or Employee) ──
  const login = (email, password, companyId) => {
    // Try HR login
    const companies = loadCompanies();
    const hrMatch = companies.find(
      (c) =>
        c.email.toLowerCase() === email.toLowerCase() &&
        c.password === password &&
        c.companyId.toUpperCase() === companyId.toUpperCase()
    );

    if (hrMatch) {
      const session = {
        email: hrMatch.email,
        name: hrMatch.name,
        role: hrMatch.role,
        designation: hrMatch.designation,
        companyId: hrMatch.companyId,
        companyName: hrMatch.companyName,
      };
      setUser(session);
      localStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
      return { success: true, user: session };
    }

    // Try Employee login
    const creds = loadEmployeeCreds();
    const empMatch = creds.find(
      (c) =>
        c.email.toLowerCase() === email.toLowerCase() &&
        c.password === password &&
        c.companyId.toUpperCase() === companyId.toUpperCase()
    );

    if (empMatch) {
      // Load employee details from company-scoped employee data
      const empDataKey = `tp_employees_${empMatch.companyId}`;
      let employees = [];
      try {
        employees = JSON.parse(localStorage.getItem(empDataKey) || "[]");
      } catch {
        employees = [];
      }

      const empDetail = employees.find(
        (e) => e.email.toLowerCase() === email.toLowerCase()
      );

      const company = companies.find(
        (c) => c.companyId.toUpperCase() === empMatch.companyId.toUpperCase()
      );

      const session = {
        email: empMatch.email,
        name: empDetail?.name || email.split("@")[0],
        role: "employee",
        designation: empDetail?.designation || "Employee",
        companyId: empMatch.companyId,
        companyName: company?.companyName || "",
      };
      setUser(session);
      localStorage.setItem(USER_SESSION_KEY, JSON.stringify(session));
      return { success: true, user: session };
    }

    return { success: false, message: "Invalid email, password, or company ID." };
  };

  // ── Register Employee (called from HR Employees page) ──
  const registerEmployee = (email, companyId) => {
    const password = generatePassword();

    const creds = loadEmployeeCreds();

    // Check if employee already has credentials for this company
    const exists = creds.find(
      (c) =>
        c.email.toLowerCase() === email.toLowerCase() &&
        c.companyId.toUpperCase() === companyId.toUpperCase()
    );
    if (exists) {
      return { success: false, message: "Employee credentials already exist.", password: null };
    }

    creds.push({
      email,
      password,
      companyId: companyId.toUpperCase(),
    });
    saveEmployeeCreds(creds);

    return { success: true, password };
  };

  // ── Logout ──
  const logout = () => {
    setUser(null);
    localStorage.removeItem(USER_SESSION_KEY);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading, registerEmployee }}>
      {children}
    </AuthContext.Provider>
  );
}
