import { useState, useEffect } from "react";

export function useAdminAuth() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const adminAuth = localStorage.getItem("hackademia_admin");
    if (adminAuth !== "true") {
      window.location.href = "/account/signin";
    } else {
      setIsAdmin(true);
      setLoading(false);
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("hackademia_admin");
    window.location.href = "/";
  };

  return { isAdmin, loading, logout };
}
