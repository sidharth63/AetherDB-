import { createContext, useContext, useEffect, useState } from "react";
import { Session } from "../utils/session";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(Session.getUser());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!Session.isLoggedIn()) {
      Session.clear();
      setUser(null);
    }

    setLoading(false);
  }, []);

  const login = ({ token, user, expiry }) => {
    Session.save({
      token,
      user,
      expiry,
    });

    setUser(user);
  };

  const logout = () => {
    Session.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;

export const useAuth = () => useContext(AuthContext);