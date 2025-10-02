import { useState } from "react";

export function LearningForm({ content, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    title: content?.title || "",
    description: content?.description || "",
    video_url: content?.video_url || "",
    content_type: content?.content_type || "video",
    category: content?.category || "",
    duration: content?.duration || 0,
    difficulty: content?.difficulty || "Beginner",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/admin/learning-content", {
        method: content ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          id: content?.id,
          duration: parseInt(formData.duration) || 0,
        }),
      });

      if (response.ok) {
        onSave();
      }
    } catch (error) {
      console.error("Failed to save learning content:", error);
    }
  };

  return (
    <div className="bg-gray-900 border border-green-400 rounded-lg p-6 mb-6">
      <h3 className="text-xl font-bold text-green-400 mb-4">
        {content ? "Edit Content" : "Add New Content"}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-green-300 text-sm mb-2">Title</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded"
              required
            />
          </div>
          <div>
            <label className="block text-green-300 text-sm mb-2">
              Content Type
            </label>
            <select
              value={formData.content_type}
              onChange={(e) =>
                setFormData({ ...formData, content_type: e.target.value })
              }
              className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded"
            >
              <option value="video">Video</option>
              <option value="tutorial">Tutorial</option>
              <option value="course">Course</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-green-300 text-sm mb-2">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded h-24"
          />
        </div>

        <div>
          <label className="block text-green-300 text-sm mb-2">Video URL</label>
          <input
            type="url"
            value={formData.video_url}
            onChange={(e) =>
              setFormData({ ...formData, video_url: e.target.value })
            }
            className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded"
            placeholder="https://youtube.com/watch?v=..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-green-300 text-sm mb-2">
              Category
            </label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded"
              placeholder="Web Security, Cryptography..."
            />
          </div>
          <div>
            <label className="block text-green-300 text-sm mb-2">
              Duration (minutes)
            </label>
            <input
              type="number"
              value={formData.duration}
              onChange={(e) =>
                setFormData({ ...formData, duration: e.target.value })
              }
              className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded"
            />
          </div>
          <div>
            <label className="block text-green-300 text-sm mb-2">
              Difficulty
            </label>
            <select
              value={formData.difficulty}
              onChange={(e) =>
                setFormData({ ...formData, difficulty: e.target.value })
              }
              className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Expert">Expert</option>
            </select>
          </div>
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            className="bg-green-400 text-black px-6 py-2 rounded hover:bg-green-300"
          >
            {content ? "Update" : "Create"} Content
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
