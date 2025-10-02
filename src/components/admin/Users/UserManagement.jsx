import { useState, useEffect } from "react";

export function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const response = await fetch("/api/admin/users");
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      }
    } catch (error) {
      console.error("Failed to load users:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center text-green-400 mt-8">
        <div className="animate-spin w-8 h-8 border-2 border-green-400 border-t-transparent rounded-full mx-auto mb-4"></div>
        <p>Loading users...</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-green-400 mb-6">
        User Management
      </h2>

      <div className="bg-gray-900 border border-green-400 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-green-400 text-black">
            <tr>
              <th className="px-4 py-3 text-left">ID</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Username</th>
              <th className="px-4 py-3 text-left">Total Points</th>
              <th className="px-4 py-3 text-left">Registered</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t border-green-400">
                <td className="px-4 py-3 text-green-300">{user.id}</td>
                <td className="px-4 py-3 text-green-300">{user.email}</td>
                <td className="px-4 py-3 text-green-300">
                  {user.name || "N/A"}
                </td>
                <td className="px-4 py-3 text-green-300">
                  {user.username || "N/A"}
                </td>
                <td className="px-4 py-3 text-green-300">
                  {user.total_points || 0}
                </td>
                <td className="px-4 py-3 text-green-300">
                  {new Date(user.created_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {users.length === 0 && (
        <div className="text-center text-green-300 mt-8">
          <p>No users registered yet.</p>
        </div>
      )}
    </div>
  );
}
