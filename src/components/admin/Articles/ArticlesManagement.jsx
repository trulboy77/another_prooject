import { useState, useEffect } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";
import { ArticleForm } from "@/components/admin/Articles/ArticleForm";

export function ArticlesManagement() {
  const [articles, setArticles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      const response = await fetch("/api/admin/articles");
      if (response.ok) {
        const data = await response.json();
        setArticles(data);
      }
    } catch (error) {
      console.error("Failed to load articles:", error);
    }
  };

  const deleteArticle = async (id) => {
    if (confirm("Are you sure you want to delete this article?")) {
      try {
        const response = await fetch(`/api/admin/articles?id=${id}`, {
          method: "DELETE",
        });
        if (response.ok) {
          loadArticles();
        }
      } catch (error) {
        console.error("Failed to delete article:", error);
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-green-400">
          Articles Management
        </h2>
        <button
          onClick={() => {
            setEditingArticle(null);
            setShowForm(true)
          }}
          className="bg-green-400 text-black px-4 py-2 rounded hover:bg-green-300 flex items-center space-x-2"
        >
          <Plus size={18} />
          <span>Add Article</span>
        </button>
      </div>

      {showForm && (
        <ArticleForm
          article={editingArticle}
          onSave={() => {
            setShowForm(false);
            setEditingArticle(null);
            loadArticles();
          }}
          onCancel={() => {
            setShowForm(false);
            setEditingArticle(null);
          }}
        />
      )}

      <div className="bg-gray-900 border border-green-400 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-green-400 text-black">
            <tr>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Category</th>
              <th className="px-4 py-3 text-left">Author</th>
              <th className="px-4 py-3 text-left">Published</th>
              <th className="px-4 py-3 text-left">Created</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {articles.map((article) => (
              <tr key={article.id} className="border-t border-green-400">
                <td className="px-4 py-3 text-green-300">{article.title}</td>
                <td className="px-4 py-3 text-green-300">{article.category}</td>
                <td className="px-4 py-3 text-green-300">
                  {article.author_name || "Unknown"}
                </td>
                <td className="px-4 py-3 text-green-300">
                  {article.published ? "Yes" : "No"}
                </td>
                <td className="px-4 py-3 text-green-300">
                  {new Date(article.created_at).toLocaleDateString()}
                </td>
                <td className="px-4 py-3">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        setEditingArticle(article);
                        setShowForm(true);
                      }}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => deleteArticle(article.id)}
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
