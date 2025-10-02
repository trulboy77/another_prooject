import useAuth from "@/utils/useAuth";

function MainComponent() {
  const { signOut } = useAuth();
  
  const handleSignOut = async () => {
    localStorage.removeItem('hackademia_admin');
    await signOut({
      callbackUrl: "/",
      redirect: true,
    });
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
              <span className="text-sm font-bold">HACKADEMIA LOGOUT</span>
            </div>
            
            <div className="p-6">
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-green-400 mb-2">
                  ╔═══════════════════════╗
                </h1>
                <h1 className="text-2xl font-bold text-green-400 mb-2">
                  ║   SESSION TERMINATE   ║
                </h1>
                <h1 className="text-2xl font-bold text-green-400 mb-4">
                  ╚═══════════════════════╝
                </h1>
                <p className="text-green-300 text-sm">LOGOUT TERMINAL</p>
              </div>

              <button
                onClick={handleSignOut}
                className="w-full bg-green-400 text-black py-2 px-4 font-bold hover:bg-green-300 transition-colors"
              >
                [TERMINATE SESSION]
              </button>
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