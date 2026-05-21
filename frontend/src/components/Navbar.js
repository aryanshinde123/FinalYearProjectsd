import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState([]);
  const historyRef = useRef(null);

  // Load history from localStorage
  useEffect(() => {
    if (showHistory) {
      const savedHistory = JSON.parse(localStorage.getItem("predictionHistory")) || [];
      setHistory(savedHistory.reverse()); // Newest first
    }
  }, [showHistory]);

  // Close history dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (historyRef.current && !historyRef.current.contains(event.target)) {
        setShowHistory(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-700 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 shadow-md group-hover:shadow-green-500/30">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>
                </svg>
              </div>
              <span className="font-extrabold text-2xl text-gray-800 tracking-tight group-hover:text-green-700 transition-colors duration-300">
                FloraDetect <span className="text-green-500">AI</span>
              </span>
            </Link>
          </div>
          <div className="flex items-center space-x-6">
            <Link
              to="/"
              className="text-gray-600 hover:text-green-600 font-semibold relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-green-500 after:transition-all after:duration-300 hover:after:w-full"
            >
              Home
            </Link>
            
            {/* History Dropdown */}
            <div className="relative" ref={historyRef}>
              <button 
                onClick={() => setShowHistory(!showHistory)}
                className="text-gray-600 hover:text-green-600 font-semibold flex items-center gap-1 relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-green-500 after:transition-all after:duration-300 hover:after:w-full"
              >
                History
                <svg className={`w-4 h-4 transition-transform duration-300 ${showHistory ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              
              {/* Dropdown Content */}
              {showHistory && (
                <div className="absolute right-0 mt-3 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden origin-top-right animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                  <div className="p-4 border-b border-gray-50 bg-gray-50/50">
                    <h3 className="font-bold text-gray-800">Prediction History</h3>
                  </div>
                  <div className="max-h-96 overflow-y-auto p-2">
                    {history.length > 0 ? (
                      <div className="space-y-2">
                        {history.map((item, index) => (
                          <div key={index} className="p-3 rounded-xl hover:bg-green-50 transition-colors duration-200 group">
                            <div className="flex justify-between items-start mb-1">
                              <span className="font-semibold text-green-700 text-sm group-hover:text-green-800">{item.disease}</span>
                              <span className="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{item.confidence}%</span>
                            </div>
                            <div className="text-xs text-gray-500 flex items-center gap-1">
                              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                              {new Date(item.timestamp).toLocaleString()}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-6 text-center text-gray-500 text-sm">
                        <svg className="w-8 h-8 mx-auto text-gray-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path></svg>
                        No history found.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {token ? (
              <button
                onClick={handleLogout}
                className="bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-600 px-5 py-2.5 rounded-xl font-bold transition-all duration-300 hover:shadow-md"
              >
                Logout
              </button>
            ) : (
              <div className="flex items-center gap-3 border-l pl-6 border-gray-200">
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-green-600 font-bold transition-colors duration-300"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold hover:shadow-lg hover:shadow-green-500/30 hover:scale-105 transition-all duration-300"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
