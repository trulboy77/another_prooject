import {
  Users,
  Plus,
  Settings,
} from "lucide-react";

const sidebarItems = [
  { id: "dashboard", label: "Dashboard", icon: Settings },
  { id: "ctf", label: "CTF Challenges", icon: Plus },
  { id: "library", label: "Library Content", icon: Plus },
  { id: "learning", label: "Learning Hub", icon: Plus },
  { id: "courses", label: "Courses", icon: Plus },
  { id: "articles", label: "Articles", icon: Plus },
  { id: "users", label: "User Management", icon: Users },
];

export function AdminSidebar({ activeTab, setActiveTab }) {
  return (
    <div className="w-64 bg-gray-900 border-r border-green-400 min-h-screen">
      <nav className="p-4">
        <ul className="space-y-2">
          {sidebarItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded text-left ${
                    activeTab === item.id
                      ? "bg-green-400 text-black"
                      : "text-green-300 hover:bg-gray-800"
                  }`}
                >
                  <IconComponent size={18} />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
