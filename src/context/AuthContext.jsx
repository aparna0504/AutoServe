import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("vsms_user")); } catch { return null; }
  });

  const login = (userData, token) => {
    localStorage.setItem("vsms_token", token);
    localStorage.setItem("vsms_user", JSON.stringify(userData));
    setUser(userData);
  };

  const updateUser = (changes) => {
    setUser((u) => {
      const next = { ...u, ...changes };
      localStorage.setItem("vsms_user", JSON.stringify(next));
      return next;
    });
  };

  const logout = () => {
    localStorage.removeItem("vsms_token");
    localStorage.removeItem("vsms_user");
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, logout, updateUser }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
