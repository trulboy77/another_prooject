import { useState, useEffect } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";
import { CourseForm } from "@/components/admin/Courses/CourseForm";

export function CoursesManagement() {
  const [courses, setCourses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const response = await fetch("/api/admin/courses");
      if (response.ok) {
        const data = await response.json();
        setCourses(data);
      }
    } catch (error) {
      console.error("Failed to load courses:", error);
    }
  };

  const deleteCourse = async (id) => {
    if (confirm("Are you sure you want to delete this course?")) {
      try {
        const response = await fetch(`/api/admin/courses?id=${id}`, {
          method: "DELETE",
        });
        if (response.ok) {
          loadCourses();
        }
      } catch (error) {
        console.error("Failed to delete course:", error);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-green-400">
          Courses Management
        </h2>
        <button
          onClick={() => {
            setEditingCourse(null);
            setShowForm(true);
          }}
          className="bg-green-400 text-black px-4 py-2 rounded hover:bg-green-300 flex items-center space-x-2"
        >
          <Plus size={18} />
          <span>Add Course</span>
        </button>
      </div>

      {showForm && (
        <CourseForm
          course={editingCourse}
          onSave={() => {
            setShowForm(false);
            setEditingCourse(null);
            loadCourses();
          }}
          onCancel={() => {
            setShowForm(false);
            setEditingCourse(null);
          }}
        />
      )}

      <div className="bg-gray-900 border border-green-400 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-green-400 text-black">
            <tr>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Instructor</th>
              <th className="px-4 py-3 text-left">Duration</th>
              <th className="px-4 py-3 text-left">Difficulty</th>
              <th className="px-4 py-3 text-left">Price</th>
              <th className="px-4 py-3 text-left">Rating</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.id} className="border-t border-green-400">
                <td className="px-4 py-3 text-green-300">{course.title}</td>
                <td className="px-4 py-3 text-green-300">
                  {course.instructor}
                </td>
                <td className="px-4 py-3 text-green-300">{course.duration}h</td>
                <td className="px-4 py-3 text-green-300">
                  {course.difficulty}
                </td>
                <td className="px-4 py-3 text-green-300">${course.price}</td>
                <td className="px-4 py-3 text-green-300">{course.rating}/5</td>
                <td className="px-4 py-3">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        setEditingCourse(course);
                        setShowForm(true);
                      }}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => deleteCourse(course.id)}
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
