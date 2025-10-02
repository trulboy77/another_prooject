import { useState } from "react";
import useAuth from "@/utils/useAuth";

function MainComponent() {
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminLogin, setAdminLogin] = useState("");
  const [adminPassword, setAdminPassword] = useState("");

  const { signInWithCredentials } = useAuth();

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    if (adminLogin === "top_C003!" && adminPassword === "Futt34!345@#") {
      localStorage.setItem('hackademia_admin', 'true');
      window.location.href = '/admin';
    } else {
      setError("Invalid admin credentials");
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!email || !password) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    try {
      await signInWithCredentials({
        email,
        password,
        callbackUrl: "/",
        redirect: true,
      });
    } catch (err) {
      const errorMessages = {
        OAuthSignin: "Couldn't start sign-in. Please try again or use a different method.",
        OAuthCallback: "Sign-in failed after redirecting. Please try again.",
        OAuthCreateAccount: "Couldn't create an account with this sign-in method. Try another option.",
        EmailCreateAccount: "This email can't be used to create an account. It may already exist.",
        Callback: "Something went wrong during sign-in. Please try again.",
        OAuthAccountNotLinked: "This account is linked to a different sign-in method. Try using that instead.",
        CredentialsSignin: "Incorrect email or password. Try again or reset your password.",
        AccessDenied: "You don't have permission to sign in.",
        Configuration: "Sign-in isn't working right now. Please try again later.",
        Verification: "Your sign-in link has expired. Request a new one.",
      };

      setError(errorMessages[err.message] || "Something went wrong. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono relative overflow-hidden">
      {/* Matrix rain background */}
      <div className="absolute inset-0 opacity-20">
        <div className="matrix-rain"></div>
      </div>
      
      <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Terminal-style container */}
          <div className="bg-black border-2 border-green-400 rounded-lg shadow-lg shadow-green-400/20">
            {/* Terminal header */}
            <div className="bg-green-400 text-black px-4 py-2 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <span className="text-sm font-bold">HACKADEMIA LOGIN</span>
            </div>
            
            <div className="p-6">
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-green-400 mb-2">
                  ╔═══════════════════════╗
                </h1>
                <h1 className="text-2xl font-bold text-green-400 mb-2">
                  ║    HACKADEMIA v2.0    ║
                </h1>
                <h1 className="text-2xl font-bold text-green-400 mb-4">
                  ╚═══════════════════════╝
                </h1>
                <p className="text-green-300 text-sm">ACCESS TERMINAL</p>
              </div>

              {/* Admin toggle */}
              <div className="mb-4 text-center">
                <button
                  onClick={() => setIsAdmin(!isAdmin)}
                  className="text-xs text-green-300 hover:text-green-100 underline"
                >
                  {isAdmin ? "← Back to User Login" : "Admin Access →"}
                </button>
              </div>

              {isAdmin ? (
                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div>
                    <label className="block text-green-300 text-sm mb-2">
                      {'>'} ADMIN_LOGIN:
                    </label>
                    <input
                      type="text"
                      value={adminLogin}
                      onChange={(e) => setAdminLogin(e.target.value)}
                      className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 focus:outline-none focus:border-green-300 font-mono"
                      placeholder="Enter admin login"
                    />
                  </div>
                  <div>
                    <label className="block text-green-300 text-sm mb-2">
                      {'>'} ADMIN_PASSWORD:
                    </label>
                    <input
                      type="password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 focus:outline-none focus:border-green-300 font-mono"
                      placeholder="Enter admin password"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-green-400 text-black py-2 px-4 font-bold hover:bg-green-300 transition-colors"
                  >
                    [ADMIN_ACCESS]
                  </button>
                </form>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4">
                  <div>
                    <label className="block text-green-300 text-sm mb-2">
                      {'>'} EMAIL:
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 focus:outline-none focus:border-green-300 font-mono"
                      placeholder="user@hackademia.com"
                    />
                  </div>
                  <div>
                    <label className="block text-green-300 text-sm mb-2">
                      {'>'} PASSWORD:
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-black border border-green-400 text-green-400 px-3 py-2 focus:outline-none focus:border-green-300 font-mono"
                      placeholder="••••••••"
                    />
                  </div>

                  {error && (
                    <div className="bg-red-900 border border-red-400 text-red-300 px-3 py-2 text-sm">
                      ERROR: {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-green-400 text-black py-2 px-4 font-bold hover:bg-green-300 transition-colors disabled:opacity-50"
                  >
                    {loading ? "[AUTHENTICATING...]" : "[LOGIN]"}
                  </button>
                </form>
              )}

              {!isAdmin && (
                <div className="mt-4 text-center">
                  <p className="text-green-300 text-sm">
                    New hacker?{" "}
                    <a
                      href="/account/signup"
                      className="text-green-400 hover:text-green-200 underline"
                    >
                      Register here
                    </a>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .matrix-rain {
          position: relative;
          width: 100%;
          height: 100vh;
          background: linear-gradient(
            to bottom,
            transparent 0%,
            rgba(0, 255, 0, 0.1) 50%,
            transparent 100%
          );
          animation: matrix-fall 20s linear infinite;
        }
        
        .matrix-rain::before {
          content: "01001000 01000001 01000011 01001011 01000001 01000100 01000101 01001101 01001001 01000001";
          position: absolute;
          top: -100%;
          left: 0;
          width: 100%;
          height: 200%;
          color: rgba(0, 255, 0, 0.3);
          font-family: monospace;
          font-size: 12px;
          line-height: 20px;
          white-space: pre-wrap;
          word-break: break-all;
          animation: matrix-scroll 15s linear infinite;
        }
        
        @keyframes matrix-fall {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        
        @keyframes matrix-scroll {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
      `}</style>
    </div>
  );
}

export default MainComponent;