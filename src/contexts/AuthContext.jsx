import { createContext, useState, useEffect } from "react";
import AuthService from "../services/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // ⚡ null par défaut
  const [loading, setLoading] = useState(true);

  // Vérifie si l'utilisateur est connecté au montage
  useEffect(() => {
    const checkAuth = async () => {
      setLoading(true);
      try {
        const currentUser = await AuthService.getCurrentUser();
        setUser(currentUser || null);
        console.log("User chargé depuis AuthService :", currentUser);
      } catch (err) {
        console.error("Erreur lors du checkAuth :", err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  // Fonction login
  const login = async (credentials) => {
    try {
      const { user: loggedUser, token } = await AuthService.login(credentials);
      setUser(loggedUser || null); // ⚡ assure que ce n’est jamais undefined
      console.log("Utilisateur connecté :", loggedUser, "Token :", token);
      return { user: loggedUser, token };
    } catch (err) {
      console.error("Erreur login :", err);
      throw err;
    }
  };

  // Fonction logout
  const logout = async () => {
    await AuthService.logout();
    setUser(null);
    console.log("Utilisateur déconnecté");
  };

  // Fonctions complémentaires
  const register = async (data) => {
    const res = await AuthService.register(data);
    return res;
  };

  const verifyEmail = async (data) => {
    const res = await AuthService.verifyEmail(data);
    return res;
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, verifyEmail, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
