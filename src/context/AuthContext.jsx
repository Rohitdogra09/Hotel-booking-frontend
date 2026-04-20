import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("hotel_user");
    return saved ? JSON.parse(saved) : null;
  });

  // ✅ Save user + JWT token on login
  const login = (userData, token) => {
    setUser(userData);
    localStorage.setItem("hotel_user", JSON.stringify(userData));
    if (token) {
      localStorage.setItem("hotel_token", token);
    }
  };

  // ✅ Clear user + token on logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem("hotel_user");
    localStorage.removeItem("hotel_token");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);