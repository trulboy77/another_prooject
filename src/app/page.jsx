import { useState, useEffect } from "react";
import {
  Shield,
  Target,
  BookOpen,
  Trophy,
  GraduationCap,
  Star,
  FileText,
  User,
  LogOut,
} from "lucide-react";
import useUser from "@/utils/useUser";

function MainComponent() {
  const [openWindows, setOpenWindows] = useState([]);
  const [activeWindow, setActiveWindow] = useState(null);
  const [time, setTime] = useState(new Date());
  const { data: user } = useUser();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const modules = [
    { id: "ctf", name: "CTF Challenges", icon: Target, color: "text-red-400" },
    { id: "profile", name: "My Profile", icon: User, color: "text-blue-400" },
    {
      id: "library",
      name: "Library",
      icon: BookOpen,
      color: "text-yellow-400",
    },
    {
      id: "leaderboard",
      name: "LeaderBoard",
      icon: Trophy,
      color: "text-orange-400",
    },
    {
      id: "learning",
      name: "Learning Hub",
      icon: GraduationCap,
      color: "text-purple-400",
    },
    { id: "courses", name: "Top Courses", icon: Star, color: "text-pink-400" },
    {
      id: "articles",
      name: "Articles",
      icon: FileText,
      color: "text-cyan-400",
    },
  ];

  const openWindow = (moduleId) => {
    if (!openWindows.find((w) => w.id === moduleId)) {
      const newWindow = {
        id: moduleId,
        title: modules.find((m) => m.id === moduleId)?.name || "Unknown",
        x: Math.random() * 200 + 100,
        y: Math.random() * 100 + 100,
        width: 800,
        height: 600,
        minimized: false,
      };
      setOpenWindows([...openWindows, newWindow]);
      setActiveWindow(moduleId);
    } else {
      setActiveWindow(moduleId);
    }
  };

  const closeWindow = (windowId) => {
    setOpenWindows(openWindows.filter((w) => w.id !== windowId));
    if (activeWindow === windowId) {
      setActiveWindow(openWindows.length > 1 ? openWindows[0].id : null);
    }
  };

  const minimizeWindow = (windowId) => {
    setOpenWindows(
      openWindows.map((w) =>
        w.id === windowId ? { ...w, minimized: !w.minimized } : w,
      ),
    );
  };

  const resizeWindow = (windowId, newWidth, newHeight) => {
    setOpenWindows(
      openWindows.map((w) =>
        w.id === windowId ? { ...w, width: newWidth, height: newHeight } : w,
      ),
    );
  };

  const moveWindow = (windowId, newX, newY) => {
    setOpenWindows(
      openWindows.map((w) =>
        w.id === windowId ? { ...w, x: newX, y: newY } : w,
      ),
    );
  };

  const renderWindowContent = (windowId) => {
    switch (windowId) {
      case "ctf":
        return <CTFChallenges />;
      case "profile":
        return <MyProfile />;
      case "library":
        return <Library />;
      case "leaderboard":
        return <LeaderBoard />;
      case "learning":
        return <LearningHub />;
      case "courses":
        return <TopCourses />;
      case "articles":
        return <Articles />;
      default:
        return <div className="p-4 text-green-400">Module not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono relative overflow-hidden">
      {/* Matrix background */}
      <div className="absolute inset-0 opacity-10">
        <div className="matrix-bg"></div>
      </div>

      {/* Desktop */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Top bar */}
        <div className="bg-gray-900 border-b border-green-400 px-4 py-2 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-bold text-green-400">HACKADEMIA OS</h1>
            <span className="text-sm text-green-300">v2.0.1</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-green-300">
              {time.toLocaleTimeString()}
            </span>
            {user ? (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-green-300">{user.email}</span>
                <button
                  onClick={() => (window.location.href = "/account/logout")}
                  className="text-red-400 hover:text-red-300"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => (window.location.href = "/account/signin")}
                className="text-green-400 hover:text-green-300 text-sm"
              >
                Login
              </button>
            )}
          </div>
        </div>

        {/* Desktop area */}
        <div className="flex-1 relative p-8">
          {/* Desktop icons */}
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6">
            {modules.map((module) => {
              const IconComponent = module.icon;
              return (
                <div
                  key={module.id}
                  className="flex flex-col items-center cursor-pointer group"
                  onDoubleClick={() => openWindow(module.id)}
                >
                  <div className="bg-gray-900 border border-green-400 rounded-lg p-4 group-hover:bg-gray-800 transition-colors">
                    <IconComponent className={`w-8 h-8 ${module.color}`} />
                  </div>
                  <span className="text-xs text-green-300 mt-2 text-center">
                    {module.name}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Windows */}
          {openWindows.map((window) => (
            <Window
              key={window.id}
              window={window}
              isActive={activeWindow === window.id}
              onClose={() => closeWindow(window.id)}
              onMinimize={() => minimizeWindow(window.id)}
              onResize={(width, height) =>
                resizeWindow(window.id, width, height)
              }
              onMove={(x, y) => moveWindow(window.id, x, y)}
              onFocus={() => setActiveWindow(window.id)}
            >
              {renderWindowContent(window.id)}
            </Window>
          ))}
        </div>

        {/* Taskbar */}
        <div className="bg-gray-900 border-t border-green-400 px-4 py-2 flex items-center space-x-2">
          {openWindows.map((window) => (
            <button
              key={window.id}
              onClick={() => {
                minimizeWindow(window.id);
                setActiveWindow(window.id);
              }}
              className={`px-3 py-1 text-xs border rounded ${
                activeWindow === window.id
                  ? "bg-green-400 text-black border-green-400"
                  : "bg-gray-800 text-green-400 border-green-400"
              }`}
            >
              {window.title}
            </button>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .matrix-bg {
          background-image: 
            linear-gradient(90deg, rgba(0,255,0,0.1) 1px, transparent 1px),
            linear-gradient(rgba(0,255,0,0.1) 1px, transparent 1px);
          background-size: 20px 20px;
          width: 100%;
          height: 100%;
          animation: matrix-move 20s linear infinite;
        }
        
        @keyframes matrix-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(20px, 20px); }
        }
      `}</style>
    </div>
  );
}

// Window component
function Window({
  window,
  isActive,
  onClose,
  onMinimize,
  onResize,
  onMove,
  onFocus,
  children,
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const handleMouseDown = (e) => {
    if (e.target.classList.contains("window-header")) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - window.x,
        y: e.clientY - window.y,
      });
      onFocus();
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      onMove(e.clientX - dragStart.x, e.clientY - dragStart.y);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsResizing(false);
  };

  useEffect(() => {
    if (isDragging || isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging, isResizing, dragStart]);

  if (window.minimized) return null;

  return (
    <div
      className={`absolute bg-black border-2 rounded-lg shadow-lg ${
        isActive ? "border-green-400 z-50" : "border-gray-600 z-40"
      }`}
      style={{
        left: window.x,
        top: window.y,
        width: window.width,
        height: window.height,
      }}
      onClick={onFocus}
    >
      {/* Window header */}
      <div
        className="window-header bg-green-400 text-black px-4 py-2 flex items-center justify-between cursor-move"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center space-x-2">
          <div
            className="w-3 h-3 bg-red-500 rounded-full cursor-pointer"
            onClick={onClose}
          ></div>
          <div
            className="w-3 h-3 bg-yellow-500 rounded-full cursor-pointer"
            onClick={onMinimize}
          ></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>
        <span className="text-sm font-bold">{window.title}</span>
        <div className="w-12"></div>
      </div>

      {/* Window content */}
      <div
        className="h-full overflow-auto"
        style={{ height: window.height - 40 }}
      >
        {children}
      </div>

      {/* Resize handle */}
      <div
        className="absolute bottom-0 right-0 w-4 h-4 cursor-se-resize"
        onMouseDown={(e) => {
          setIsResizing(true);
          setDragStart({ x: e.clientX, y: e.clientY });
        }}
      >
        <div className="w-full h-full bg-green-400 opacity-50"></div>
      </div>
    </div>
  );
}

// Placeholder components for each module
function CTFChallenges() {
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [flagInput, setFlagInput] = useState("");
  const [submissionResult, setSubmissionResult] = useState(null);
  const { data: user } = useUser();

  useEffect(() => {
    loadChallenges();
  }, []);

  const loadChallenges = async () => {
    try {
      const response = await fetch("/api/ctf-challenges");
      if (response.ok) {
        const data = await response.json();
        setChallenges(data);
      }
    } catch (error) {
      console.error("Failed to load challenges:", error);
    } finally {
      setLoading(false);
    }
  };

  const submitFlag = async () => {
    if (!user) {
      setSubmissionResult({ error: "Please login to submit flags" });
      return;
    }

    if (!flagInput.trim()) {
      setSubmissionResult({ error: "Please enter a flag" });
      return;
    }

    try {
      const response = await fetch("/api/ctf-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: selectedChallenge.id,
          flag: flagInput,
        }),
      });

      const result = await response.json();
      setSubmissionResult(result);
      setFlagInput("");

      if (result.isCorrect) {
        setTimeout(() => {
          setSelectedChallenge(null);
          setSubmissionResult(null);
        }, 3000);
      }
    } catch (error) {
      setSubmissionResult({ error: "Failed to submit flag" });
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case "easy":
        return "text-green-400";
      case "medium":
        return "text-yellow-400";
      case "hard":
        return "text-orange-400";
      case "expert":
        return "text-red-400";
      default:
        return "text-green-400";
    }
  };

  if (loading) {
    return (
      <div className="p-4 text-green-400 flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-green-400 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p>Loading challenges...</p>
        </div>
      </div>
    );
  }

  if (selectedChallenge) {
    return (
      <div className="p-4 text-green-400 h-full overflow-auto">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => {
              setSelectedChallenge(null);
              setSubmissionResult(null);
              setFlagInput("");
            }}
            className="text-green-300 hover:text-green-100"
          >
            ← Back to Challenges
          </button>
          <span
            className={`text-sm ${getDifficultyColor(selectedChallenge.difficulty)}`}
          >
            {selectedChallenge.difficulty} • {selectedChallenge.points} pts
          </span>
        </div>

        <h2 className="text-xl font-bold mb-2">{selectedChallenge.title}</h2>
        <p className="text-green-300 text-sm mb-4">
          Category: {selectedChallenge.category}
        </p>

        <div className="bg-gray-900 border border-green-400 rounded p-4 mb-6">
          <h3 className="text-lg font-bold mb-2">Description</h3>
          <p className="text-green-300 whitespace-pre-wrap">
            {selectedChallenge.description}
          </p>
        </div>

        {selectedChallenge.hints && selectedChallenge.hints.length > 0 && (
          <div className="bg-gray-900 border border-yellow-400 rounded p-4 mb-6">
            <h3 className="text-lg font-bold mb-2 text-yellow-400">Hints</h3>
            <ul className="text-yellow-300 space-y-1">
              {selectedChallenge.hints.map((hint, index) => (
                <li key={index}>• {hint}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="bg-gray-900 border border-green-400 rounded p-4">
          <h3 className="text-lg font-bold mb-4">Submit Flag</h3>
          <div className="flex space-x-2 mb-4">
            <input
              type="text"
              value={flagInput}
              onChange={(e) => setFlagInput(e.target.value)}
              placeholder="HACKADEMIA{your_flag_here}"
              className="flex-1 bg-black border border-green-400 text-green-400 px-3 py-2 rounded font-mono"
              onKeyPress={(e) => e.key === "Enter" && submitFlag()}
            />
            <button
              onClick={submitFlag}
              className="bg-green-400 text-black px-6 py-2 rounded hover:bg-green-300 font-bold"
            >
              Submit
            </button>
          </div>

          {submissionResult && (
            <div
              className={`p-3 rounded border ${
                submissionResult.isCorrect
                  ? "bg-green-900 border-green-400 text-green-300"
                  : "bg-red-900 border-red-400 text-red-300"
              }`}
            >
              {submissionResult.message || submissionResult.error}
              {submissionResult.pointsEarned > 0 && (
                <div className="mt-2 font-bold">
                  +{submissionResult.pointsEarned} points earned!
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 text-green-400 h-full overflow-auto">
      <h2 className="text-xl font-bold mb-4">CTF Challenges</h2>

      {!user && (
        <div className="bg-yellow-900 border border-yellow-400 text-yellow-300 p-3 rounded mb-4">
          Please login to submit flags and earn points!
        </div>
      )}

      <div className="grid gap-4">
        {challenges.map((challenge) => (
          <div
            key={challenge.id}
            className="bg-gray-900 border border-green-400 rounded-lg p-4 hover:bg-gray-800 cursor-pointer transition-colors"
            onClick={() => setSelectedChallenge(challenge)}
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-lg font-bold text-green-400">
                {challenge.title}
              </h3>
              <div className="flex items-center space-x-2">
                <span
                  className={`text-sm ${getDifficultyColor(challenge.difficulty)}`}
                >
                  {challenge.difficulty}
                </span>
                <span className="text-green-300 text-sm">
                  {challenge.points} pts
                </span>
              </div>
            </div>
            <p className="text-green-300 text-sm mb-2">
              Category: {challenge.category}
            </p>
            <p className="text-green-300 text-sm line-clamp-2">
              {challenge.description.substring(0, 150)}...
            </p>
          </div>
        ))}
      </div>

      {challenges.length === 0 && (
        <div className="text-center text-green-300 mt-8">
          <p>No challenges available yet.</p>
          <p className="text-sm mt-2">Check back later for new challenges!</p>
        </div>
      )}
    </div>
  );
}

function MyProfile() {
  return (
    <div className="p-4 text-green-400">
      <h2 className="text-xl font-bold mb-4">My Profile</h2>
      <p>User profile information will be displayed here...</p>
    </div>
  );
}

function Library() {
  return (
    <div className="p-4 text-green-400">
      <h2 className="text-xl font-bold mb-4">Library</h2>
      <p>Books, writeups, and cheat sheets will be available here...</p>
    </div>
  );
}

function LeaderBoard() {
  return (
    <div className="p-4 text-green-400">
      <h2 className="text-xl font-bold mb-4">LeaderBoard</h2>
      <p>Top hackers ranking will be shown here...</p>
    </div>
  );
}

function LearningHub() {
  return (
    <div className="p-4 text-green-400">
      <h2 className="text-xl font-bold mb-4">Learning Hub</h2>
      <p>Video lessons and tutorials will be available here...</p>
    </div>
  );
}

function TopCourses() {
  return (
    <div className="p-4 text-green-400">
      <h2 className="text-xl font-bold mb-4">Top Courses</h2>
      <p>Featured cybersecurity courses will be listed here...</p>
    </div>
  );
}

function Articles() {
  return (
    <div className="p-4 text-green-400">
      <h2 className="text-xl font-bold mb-4">Articles</h2>
      <p>Latest cybersecurity articles will be displayed here...</p>
    </div>
  );
}

export default MainComponent;
