import { useState } from "react";

export function ArticleForm({ article, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    title: article?.title || "",
    content: article?.content || "",
    excerpt: article?.excerpt || "",
    category: article?.category || "",
    tags: article?.tags?.join(", ") || "",
    featured_image: article?.featured_image || "",
    published: article?.published || false,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/admin/articles", {
        method: article ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          id: article?.id,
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
      console.error("Failed to save article:", error);
    }
  };

  return (
    <div className="bg-gray-900 border border-green-400 rounded-lg p-6 mb-6">
      <h3 className="text-xl font-bold text-green-400 mb-4">
        {article ? "Edit Article" : "Add New Article"}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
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
          <label className="block text-green-300 text-sm mb-2">Excerpt</label>
          <textarea
            value={formData.excerpt}
            onChange={(e) =>
              setFormData({ ...formData, excerpt: e.target.value })
            }
            className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded h-20"
          />
        </div>

        <div>
          <label className="block text-green-300 text-sm mb-2">Content</label>
          <textarea
            value={formData.content}
            onChange={(e) =>
              setFormData({ ...formData, content: e.target.value })
            }
            className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded h-40"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              placeholder="Cybersecurity News, Tutorials..."
            />
          </div>
          <div>
            <label className="block text-green-300 text-sm mb-2">
              Featured Image URL
            </label>
            <input
              type="url"
              value={formData.featured_image}
              onChange={(e) =>
                setFormData({ ...formData, featured_image: e.target.value })
              }
              className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded"
            />
          </div>
        </div>

        <div>
          <label className="block text-green-300 text-sm mb-2">
            Tags (comma separated)
          </label>
          <input
            type="text"
            value={formData.tags}
            onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded"
            placeholder="hacking, security, tutorials"
          />
        </div>

        <div>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.published}
              onChange={(e) =>
                setFormData({ ...formData, published: e.target.checked })
              }
              className="text-green-400"
            />
            <span className="text-green-300">Published</span>
          </label>
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            className="bg-green-400 text-black px-6 py-2 rounded hover:bg-green-300"
          >
            {article ? "Update" : "Create"} Article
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
