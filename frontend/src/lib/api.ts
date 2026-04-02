// URL de notre serveur backend Express Local
const API_URL = "http://localhost:5000/api";

/**
 * Service API Centralisé
 * 
 * Justification pour le prof : On centralise ici toutes les requêtes HTTP (fetch).
 * Ça permet de garder les fichiers de Page (comme signup ou login) propres 
 * et concentrés uniquement sur "l'affichage" et non sur la "logique de transfert de data".
 * 
 * Méthodes disponibles :
 *   - register(userData)              — Inscription
 *   - login(credentials)              — Connexion + stockage du token
 *   - forgotPassword(email)           — Envoi du code OTP par email
 *   - verifyOTP(email, code)          — Vérification du code OTP
 *   - resetPassword(token, password)  — Réinitialisation du mot de passe
 *   - logout()                        — Déconnexion (suppression du token local)
 *   - getToken()                      — Récupérer le token stocké
 *   - getUser()                       — Récupérer les infos de l'utilisateur stockées
 */

export const authAPI = {
  // 1. Fonction Inscription (Sign Up)
  register: async (userData: any) => {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Erreur lors de l'inscription");
    }

    return data;
  },

  // 2. Fonction Connexion (Log In)
  login: async (credentials: any) => {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Erreur lors de la connexion");
    }

    // Quand on reçoit le Token JWT, on le sauvegarde localement dans le navigateur
    // On sauvegarde aussi les infos user pour les afficher sur le dashboard
    if (data.token) {
      localStorage.setItem("triqi_token", data.token);
      localStorage.setItem("triqi_user", JSON.stringify(data.user));
    }

    return data;
  },

  // 3. Fonction Mot de passe oublié (Forgot Password)
  // Envoie un code OTP à l'email de l'utilisateur
  forgotPassword: async (email: string) => {
    const response = await fetch(`${API_URL}/auth/forgot-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Erreur lors de l'envoi du code");
    }

    return data;
  },

  // 4. Fonction Vérification du code OTP
  // Renvoie un token temporaire de réinitialisation si le code est correct
  verifyOTP: async (email: string, code: string) => {
    const response = await fetch(`${API_URL}/auth/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, code }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Code invalide");
    }

    return data;
  },

  // 5. Fonction Réinitialisation du mot de passe
  // Utilise le token temporaire obtenu après vérification OTP
  resetPassword: async (token: string, password: string) => {
    const response = await fetch(`${API_URL}/auth/reset-password`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Erreur lors de la réinitialisation");
    }

    return data;
  },

  // 6. Déconnexion — supprime le token et les infos du localStorage
  logout: () => {
    localStorage.removeItem("triqi_token");
    localStorage.removeItem("triqi_user");
  },

  // 7. Récupérer le token JWT stocké
  getToken: () => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("triqi_token");
  },

  // 8. Récupérer les infos de l'utilisateur connecté
  getUser: () => {
    if (typeof window === "undefined") return null;
    const user = localStorage.getItem("triqi_user");
    return user ? JSON.parse(user) : null;
  },
};
