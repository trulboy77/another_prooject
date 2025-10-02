import { useState } from "react";

export function CourseForm({ course, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    title: course?.title || "",
    description: course?.description || "",
    instructor: course?.instructor || "",
    duration: course?.duration || 0,
    difficulty: course?.difficulty || "Beginner",
    price: course?.price || 0,
    rating: course?.rating || 0,
    thumbnail_url: course?.thumbnail_url || "",
    course_url: course?.course_url || "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/admin/courses", {
        method: course ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          id: course?.id,
          duration: parseInt(formData.duration) || 0,
          price: parseFloat(formData.price) || 0,
          rating: parseFloat(formData.rating) || 0,
        }),
      });

      if (response.ok) {
        onSave();
      }
    } catch (error) {
      console.error("Failed to save course:", error);
    }
  };

  return (
    <div className="bg-gray-900 border border-green-400 rounded-lg p-6 mb-6">
      <h3 className="text-xl font-bold text-green-400 mb-4">
        {course ? "Edit Course" : "Add New Course"}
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
              Instructor
            </label>
            <input
              type="text"
              value={formData.instructor}
              onChange={(e) =>
                setFormData({ ...formData, instructor: e.target.value })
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
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-green-300 text-sm mb-2">
              Duration (hours)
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
          <div>
            <label className="block text-green-300 text-sm mb-2">
              Price ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
              className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded"
            />
          </div>
          <div>
            <label className="block text-green-300 text-sm mb-2">
              Rating (1-5)
            </label>
            <input
              type="number"
              min="1"
              max="5"
              step="0.1"
              value={formData.rating}
              onChange={(e) =>
                setFormData({ ...formData, rating: e.target.value })
              }
              className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-green-300 text-sm mb-2">
              Thumbnail URL
            </label>
            <input
              type="url"
              value={formData.thumbnail_url}
              onChange={(e) =>
                setFormData({ ...formData, thumbnail_url: e.target.value })
              }
              className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded"
            />
          </div>
          <div>
            <label className="block text-green-300 text-sm mb-2">
              Course URL
            </label>
            <input
              type="url"
              value={formData.course_url}
              onChange={(e) =>
                setFormData({ ...formData, course_url: e.target.value })
              }
              className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 rounded"
            />
          </div>
        </div>

        <div className="flex space-x-4">
          <button
            type="submit"
            className="bg-green-400 text-black px-6 py-2 rounded hover:bg-green-300"
          >
            {course ? "Update" : "Create"} Course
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
