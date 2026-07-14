const TOKEN = "aether_token";
const USER = "aether_user";
const EXPIRY = "aether_expiry";

export const Session = {
  save({ token, user, expiry }) {
    localStorage.setItem(TOKEN, token);
    localStorage.setItem(USER, JSON.stringify(user));
    localStorage.setItem(EXPIRY, expiry);
  },

  clear() {
    localStorage.removeItem(TOKEN);
    localStorage.removeItem(USER);
    localStorage.removeItem(EXPIRY);
  },

  getToken() {
    return localStorage.getItem(TOKEN);
  },

  getUser() {
    const user = localStorage.getItem(USER);
    return user ? JSON.parse(user) : null;
  },

  isLoggedIn() {
    const expiry = localStorage.getItem(EXPIRY);

    if (!expiry) return false;

    return Date.now() < Number(expiry);
  },
};