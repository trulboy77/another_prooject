import { useState, useEffect } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";
import { CTFForm } from "@/components/admin/CTF/CTFForm";

export function CTFManagement() {
  const [challenges, setChallenges] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingChallenge, setEditingChallenge] = useState(null);

  useEffect(() => {
    loadChallenges();
  }, []);

  const loadChallenges = async () => {
    try {
      const response = await fetch("/api/admin/ctf-challenges");
      if (response.ok) {
        const data = await response.json();
        setChallenges(data);
      }
    } catch (error) {
      console.error("Failed to load challenges:", error);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-green-400">CTF Challenges</h2>
        <button
          onClick={() => {
            setEditingChallenge(null);
            setShowForm(true);
          }}
          className="bg-green-400 text-black px-4 py-2 rounded hover:bg-green-300 flex items-center space-x-2"
        >
          <Plus size={18} />
          <span>Add Challenge</span>
        </button>
      </div>

      {showForm && (
        <CTFForm
          challenge={editingChallenge}
          onSave={() => {
            setShowForm(false);
            setEditingChallenge(null);
            loadChallenges();
          }}
          onCancel={() => {
            setShowForm(false);
            setEditingChallenge(null);
          }}
        />
      )}

      <div className="bg-gray-900 border border-green-400 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-green-400 text-black">
            <tr>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Category</th>
              <th className="px-4 py-3 text-left">Difficulty</th>
              <th className="px-4 py-3 text-left">Points</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {challenges.map((challenge) => (
              <tr key={challenge.id} className="border-t border-green-400">
                <td className="px-4 py-3 text-green-300">{challenge.title}</td>
                <td className="px-4 py-3 text-green-300">
                  {challenge.category}
                </td>
                <td className="px-4 py-3 text-green-300">
                  {challenge.difficulty}
                </td>
                <td className="px-4 py-3 text-green-300">{challenge.points}</td>
                <td className="px-4 py-3">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        setEditingChallenge(challenge);
                        setShowForm(true);
                      }}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      <Edit size={16} />
                    </button>
                    <button className="text-red-400 hover:text-red-300">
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
