export function AdminHeader({ onLogout }) {
  return (
    <div className="bg-gray-900 border-b border-green-400 px-6 py-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-green-400">
            HACKADEMIA ADMIN
          </h1>
          <span className="text-sm text-green-300 bg-green-400 text-black px-2 py-1 rounded">
            ADMIN PANEL
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => (window.location.href = "/")}
            className="text-green-300 hover:text-green-100 text-sm"
          >
            Back to Site
          </button>
          <button
            onClick={onLogout}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
