import { useState, useEffect } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";
import { LearningForm } from "@/components/admin/Learning/LearningForm";

export function LearningManagement() {
  const [content, setContent] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingContent, setEditingContent] = useState(null);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      const response = await fetch("/api/admin/learning-content");
      if (response.ok) {
        const data = await response.json();
        setContent(data);
      }
    } catch (error) {
      console.error("Failed to load learning content:", error);
    }
  };

  const deleteContent = async (id) => {
    if (confirm("Are you sure you want to delete this content?")) {
      try {
        const response = await fetch(`/api/admin/learning-content?id=${id}`, {
          method: "DELETE",
        });
        if (response.ok) {
          loadContent();
        }
      } catch (error) {
        console.error("Failed to delete content:", error);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-green-400">
          Learning Hub Management
        </h2>
        <button
          onClick={() => {
            setEditingContent(null);
            setShowForm(true);
          }}
          className="bg-green-400 text-black px-4 py-2 rounded hover:bg-green-300 flex items-center space-x-2"
        >
          <Plus size={18} />
          <span>Add Content</span>
        </button>
      </div>

      {showForm && (
        <LearningForm
          content={editingContent}
          onSave={() => {
            setShowForm(false);
            setEditingContent(null);
            loadContent();
          }}
          onCancel={() => {
            setShowForm(false);
            setEditingContent(null);
          }}
        />
      )}

      <div className="bg-gray-900 border border-green-400 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-green-400 text-black">
            <tr>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Type</th>
              <th className="px-4 py-3 text-left">Category</th>
              <th className="px-4 py-3 text-left">Duration</th>
              <th className="px-4 py-3 text-left">Difficulty</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {content.map((item) => (
              <tr key={item.id} className="border-t border-green-400">
                <td className="px-4 py-3 text-green-300">{item.title}</td>
                <td className="px-4 py-3 text-green-300">
                  {item.content_type}
                </td>
                <td className="px-4 py-3 text-green-300">{item.category}</td>
                <td className="px-4 py-3 text-green-300">
                  {item.duration} min
                </td>
                <td className="px-4 py-3 text-green-300">{item.difficulty}</td>
                <td className="px-4 py-3">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        setEditingContent(item);
                        setShowForm(true);
                      }}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => deleteContent(item.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
