import { Users, UserCheck, Clock } from "lucide-react";

export function Dashboard({ stats }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-green-400 mb-6">Dashboard</h2>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-900 border border-green-400 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-300 text-sm">Total Users</p>
              <p className="text-3xl font-bold text-green-400">
                {stats.totalUsers}
              </p>
            </div>
            <Users className="text-green-400" size={32} />
          </div>
        </div>

        <div className="bg-gray-900 border border-green-400 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-300 text-sm">Online Now</p>
              <p className="text-3xl font-bold text-green-400">
                {stats.onlineUsers}
              </p>
            </div>
            <UserCheck className="text-green-400" size={32} />
          </div>
        </div>

        <div className="bg-gray-900 border border-green-400 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-300 text-sm">Active (1h ago)</p>
              <p className="text-3xl font-bold text-green-400">
                {stats.recentUsers}
              </p>
            </div>
            <Clock className="text-green-400" size={32} />
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="bg-gray-900 border border-green-400 rounded-lg p-6">
        <h3 className="text-xl font-bold text-green-400 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button className="bg-green-400 text-black px-4 py-2 rounded hover:bg-green-300">
            Add CTF Challenge
          </button>
          <button className="bg-green-400 text-black px-4 py-2 rounded hover:bg-green-300">
            Add Article
          </button>
          <button className="bg-green-400 text-black px-4 py-2 rounded hover:bg-green-300">
            Add Course
          </button>
          <button className="bg-green-400 text-black px-4 py-2 rounded hover:bg-green-300">
            View Users
          </button>
        </div>
      </div>
    </div>
  );
}
