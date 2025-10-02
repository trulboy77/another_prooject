import { useState } from "react";

export function CTFForm({ challenge, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    title: challenge?.title || "",
    description: challenge?.description || "",
    category: challenge?.category || "",
    difficulty: challenge?.difficulty || "Easy",
    points: challenge?.points || 100,
    flag: challenge?.flag || "",
    hints: challenge?.hints?.join("\n") || "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/admin/ctf-challenges", {
        method: challenge ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          id: challenge?.id,
          hints: formData.hints.split("\n").filter((h) => h.trim()),
        }),
      });

      if (response.ok) {
        onSave();
      }
    } catch (error) {
      console.error("Failed to save challenge:", error);
    }
  };

  return (
    <div className="bg-gray-900 border border-green-400 rounded-lg p-6 mb-6">
      <h3 className="text-xl font-bold text-green-400 mb-4">
        {challenge ? "Edit Challenge" : "Add New Challenge"}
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
              Category
            </label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
              <option value="Expert">Expert</option>
            </select>
          </div>
          <div>
            <label className="block text-green-300 text-sm mb-2">Points</label>
            <input
              type="number"
              value={formData.points}
              onChange={(e) =>
                setFormData({ ...formData, points: parseInt(e.target.value) })
              }
              className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded"
              required
            />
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
            required
          />
        </div>

        <div>
          <label className="block text-green-300 text-sm mb-2">Flag</label>
          <input
            type="text"
            value={formData.flag}
            onChange={(e) => setFormData({ ...formData, flag: e.target.value })}
            className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded"
            required
          />
        </div>

        <div>
          <label className="block text-green-300 text-sm mb-2">
            Hints (one per line)
          </label>
          <textarea
            value={formData.hints}
            onChange={(e) =>
              setFormData({ ...formData, hints: e.target.value })
            }
            className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded h-20"
            placeholder="Hint 1&#10;Hint 2&#10;Hint 3"
          />
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            className="bg-green-400 text-black px-6 py-2 rounded hover:bg-green-300"
          >
            {challenge ? "Update" : "Create"} Challenge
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
