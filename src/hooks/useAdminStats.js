import { useState, useEffect } from "react";

export function useAdminStats() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    onlineUsers: 0,
    recentUsers: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const response = await fetch("/api/admin/stats");
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error("Failed to load stats:", error);
    }
  };

  return stats;
}
