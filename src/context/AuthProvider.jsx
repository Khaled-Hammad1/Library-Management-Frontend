import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";

const base = import.meta.env.VITE_API_URL;
const AUTH_API = `${base}/Auth`;

export default function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);
  const [id, setID] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Restore the JWT in memory from the server-side HttpOnly cookie on refresh.
  useEffect(() => {
    const controller = new AbortController();

    async function restoreSession() {
      try {
        const response = await fetch(`${AUTH_API}/RestoreSession`, {
          method: "POST",
          credentials: "include",
          signal: controller.signal,
        });

        if (!response.ok) {
          if (response.status !== 401) {
            console.error("Session restore failed:", response.status);
          }
          return;
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setToken(data.token);
          setRole(data.role);
          setID(data.id);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Could not restore session:", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setAuthLoading(false);
        }
      }
    }

    restoreSession();
    return () => controller.abort();
  }, []);

  function login(newToken, newRole, newId) {
    setToken(newToken);
    setRole(newRole);
    setID(newId);
  }

  // The server must clear the cookie, not just the React state.
  // Returns true on success so callers can await logout before navigating.
  async function logout() {
    try {
      const response = await fetch(`${AUTH_API}/Logout`, {
        method: "POST",
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error(`Logout failed: ${response.status}`);
      }

      setToken(null);
      setRole(null);
      setID(null);
      return true;
    } catch (error) {
      console.error("Could not log out:", error);
      return false;
    }
  }

  return (
    <AuthContext.Provider value={{ token, role, id, login, logout, authLoading }}>
      {authLoading ? null : children}
    </AuthContext.Provider>
  );
}
