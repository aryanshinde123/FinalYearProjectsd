import { useState } from "react";
import axios from "axios";

function Home() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  /* =========================
     Handle Image Change
  ========================= */
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult(null); // Reset result on new upload
    }
  };

  /* =========================
     Handle Prediction
  ========================= */
  const handlePredict = async () => {
    if (!image) {
      alert("Please upload image");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("image", image);

      const token = localStorage.getItem("token");
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

      const response = await axios.post(
        `http://${window.location.hostname}:5000/api/predict`,
        formData,
        config
      );

      const data = response.data;
      setResult(data);
      setLoading(false);

    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-full py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-800 mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            AI-Powered Plant Doctor
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
            Upload a photo of your plant's leaf and let our advanced neural network diagnose any diseases instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Left Column: Upload Area */}
          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 transform transition-all duration-500 hover:shadow-2xl hover:-translate-y-1">
            <div className="mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800">1. Upload Image</h2>
            </div>
            
            <div className="relative group">
              <label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-72 border-2 border-dashed border-gray-300 rounded-3xl cursor-pointer bg-gray-50 hover:bg-green-50 hover:border-green-400 transition-all duration-300 overflow-hidden">
                {preview ? (
                  <img src={preview} alt="Preview" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <svg className="w-16 h-16 text-gray-400 mb-4 group-hover:text-green-500 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    <p className="mb-2 text-sm text-gray-500 font-semibold"><span className="text-green-600">Click to upload</span> or drag and drop</p>
                    <p className="text-xs text-gray-400">PNG, JPG up to 10MB</p>
                  </div>
                )}
                <input id="file-upload" type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
              </label>
            </div>

            <button
              onClick={handlePredict}
              disabled={loading || !image}
              className={`mt-8 w-full py-4 rounded-2xl text-lg font-bold flex items-center justify-center gap-2 transition-all duration-300 ${
                !image 
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                  : loading 
                    ? 'bg-green-100 text-green-700 cursor-wait' 
                    : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:shadow-lg hover:shadow-green-500/40 hover:-translate-y-0.5'
              }`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-green-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Analyzing Leaf Structure...
                </>
              ) : (
                <>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                  Predict Disease
                </>
              )}
            </button>
          </div>

          {/* Right Column: Results Area */}
          <div className="h-full">
            {loading ? (
              <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 h-full flex flex-col items-center justify-center min-h-[400px] animate-pulse">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <div className="w-10 h-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <div className="h-6 bg-gray-200 rounded-full w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded-full w-1/2"></div>
              </div>
            ) : result ? (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-3xl shadow-xl shadow-green-100/50 border border-green-100 h-full animate-in fade-in slide-in-from-right-8 duration-500">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-green-600 shadow-sm">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800">2. Diagnosis Ready</h2>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-white/50 mb-6">
                  <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold mb-1">Detected Condition</p>
                  <p className="text-3xl font-bold text-green-700 break-words">{result.disease}</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-white/50">
                  <div className="flex justify-between items-end mb-2">
                    <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Confidence Score</p>
                    <span className="text-2xl font-bold text-gray-800">{result.confidence}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-green-400 to-emerald-500 h-3 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${result.confidence}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-400 mt-3 text-right">
                    Based on AI neural network analysis
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-white p-8 rounded-3xl border-2 border-dashed border-gray-200 h-full flex flex-col items-center justify-center min-h-[400px] text-center opacity-60">
                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
                </div>
                <h3 className="text-xl font-bold text-gray-400 mb-2">Awaiting Image</h3>
                <p className="text-gray-400 max-w-xs">Upload a plant leaf image on the left and click predict to see the diagnosis here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;