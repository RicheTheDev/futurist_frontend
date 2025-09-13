import {
  loginRequest,
  registerRequest,
  verifyEmailRequest,
  meRequest,
  logoutRequest,
} from "../api/authApi";

class AuthService {
  async login(credentials) {
    console.log("⚡ AuthService.login appelé avec :", credentials);
    const res = await loginRequest(credentials);
    console.log("⚡ Login response :", res);

    // ⚡ Accéder correctement à user et token
    const { user, token } = res.data.data;

    // ⚡ Sauvegarde dans localStorage
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    console.log("⚡ LocalStorage mis à jour :", localStorage.getItem("user"), localStorage.getItem("token"));

    return { user, token };
  }

  async register(data) {
    console.log("⚡ AuthService.register appelé avec :", data);
    const res = await registerRequest(data);
    console.log("⚡ Register response :", res);
    return res.data;
  }

  async verifyEmail(data) {
    console.log("⚡ AuthService.verifyEmail appelé avec :", data);
    const res = await verifyEmailRequest(data);
    console.log("⚡ VerifyEmail response :", res);
    return res.data;
  }

  async getCurrentUser() {
    const token = localStorage.getItem("token");
    console.log("⚡ AuthService.getCurrentUser token :", token);

    if (!token) {
      console.log("❌ Pas de token trouvé, retourne null");
      return null;
    }

    try {
      const res = await meRequest(token);
      console.log("⚡ Me response :", res);

      // ⚡ fallback sur le user stocké en localStorage
      return res.data?.user || JSON.parse(localStorage.getItem("user"));
    } catch (err) {
      console.error("❌ Erreur getCurrentUser :", err);
      return JSON.parse(localStorage.getItem("user"));
    }
  }

  async logout() {
    const token = localStorage.getItem("token");
    console.log("⚡ AuthService.logout token :", token);

    await logoutRequest(token);

    // ⚡ Nettoyage
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    console.log("⚡ LocalStorage vidé : user et token");
  }
}

export default new AuthService();
