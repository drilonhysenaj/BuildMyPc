import { createContext, useContext, useState } from "react";
import * as authApi from "../api/auth";

const AuthContext = createContext(null);

function loadUser() {
  try {
    const saved = JSON.parse(localStorage.getItem("user"));
    if (!saved || new Date(saved.expiresAt) <= new Date()) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      return null;
    }
    return saved;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadUser);

  function saveSession(data) {
    const userData = {
      userId: data.userId,
      fullName: data.fullName,
      email: data.email,
      role: data.role,
      expiresAt: data.expiresAt,
    };
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  }

  async function login(email, password) {
    saveSession(await authApi.login(email, password));
  }

  async function register(fullName, email, password) {
    saveSession(await authApi.register(fullName, email, password));
  }

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }

  const value = { user, isAdmin: user?.role === "Admin", login, register, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
//Çka bën, me pak fjalë: është "kujtesa" e React-it për kush është i kyçur.

//login / register: thërrasin backend-in dhe e ruajnë token-in në browser.
//logout: e fshin token-in.
//loadUser: kur rifreskon faqen, të mban të kyçur, përveç nëse token-i ka skaduar.
//useAuth(): çdo faqe, si Navbar-i ose Login-i, e përdor këtë për ta ditur kush është i kyçur.

