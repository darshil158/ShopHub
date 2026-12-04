import { createContext, useContext, useState, useEffect } from "react";
import { getProfile, loginUser, registerUser } from "../api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restoreAuth = async () => {
      const savedToken = localStorage.getItem("token");
      if (savedToken) {
        try {
          const res = await getProfile();
          const userData = res.data?.data || res.data?.user || res.data;
          setUser(userData);
          setToken(savedToken);
        } catch (err) {
          console.warn(
            "Token verification failed, clearing auth session:",
            err.message,
          );
          localStorage.removeItem("token");
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };
    restoreAuth();
  }, []);

  const login = async (email, password) => {
    const res = await loginUser({ email, password });
    const newToken = res.data?.token;
    const userData = res.data?.data || res.data?.user;
    if (newToken) {
      localStorage.setItem("token", newToken);
      setToken(newToken);
      setUser(userData);
    }
    return userData;
  };

  const register = async (name, email, password) => {
    const res = await registerUser({ name, email, password });
    const newToken = res.data?.token;
    const userData = res.data?.data || res.data?.user;
    if (newToken) {
      localStorage.setItem("token", newToken);
      setToken(newToken);
      setUser(userData);
    }
    return userData;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  const isAuthenticated = !!token && !!user;

  return (
    <AuthContext.Provider
      value={{ user, token, loading, isAuthenticated, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export default AuthContext;
