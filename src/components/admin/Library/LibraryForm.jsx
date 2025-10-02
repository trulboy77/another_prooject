import { useState } from "react";

export function LibraryForm({ content, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    title: content?.title || "",
    content_type: content?.content_type || "book",
    description: content?.description || "",
    content: content?.content || "",
    file_url: content?.file_url || "",
    tags: content?.tags?.join(", ") || "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/admin/library-content", {
        method: content ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          id: content?.id,
          tags: formData.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter((tag) => tag),
        }),
      });

      if (response.ok) {
        onSave();
      }
    } catch (error) {
      console.error("Failed to save library content:", error);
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
              <option value="book">Book</option>
              <option value="writeup">Writeup</option>
              <option value="cheatsheet">Cheat Sheet</option>
              <option value="guide">Guide</option>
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
          <label className="block text-green-300 text-sm mb-2">Content</label>
          <textarea
            value={formData.content}
            onChange={(e) =>
              setFormData({ ...formData, content: e.target.value })
            }
            className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded h-32"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-green-300 text-sm mb-2">
              File URL (optional)
            </label>
            <input
              type="url"
              value={formData.file_url}
              onChange={(e) =>
                setFormData({ ...formData, file_url: e.target.value })
              }
              className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded"
            />
          </div>
          <div>
            <label className="block text-green-300 text-sm mb-2">
              Tags (comma separated)
            </label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) =>
                setFormData({ ...formData, tags: e.target.value })
              }
              className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded"
              placeholder="cybersecurity, linux, networking"
            />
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
