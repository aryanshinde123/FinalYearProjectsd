const Prediction = require("../models/Prediction");

const predictDisease = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image uploaded",
      });
    }

    // This is the uploaded image URL (e.g., from Cloudinary or local path)
    const imageUrl = req.file.path;
    console.log("📸 Image uploaded successfully:", imageUrl);

    // =====================================================================
    // CALL FLASK ML SERVICE
    // =====================================================================
    // Flask service runs on port 5001. We use /predict endpoint.
    const FLASK_API_URL = "http://127.0.0.1:5001/predict";

    console.log("🛰️ Forwarding prediction request to Flask API...");
    
    // We send a JSON payload containing the image url
    const flaskResponse = await fetch(FLASK_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        image_url: imageUrl
      }),
    });

    if (!flaskResponse.ok) {
      const errorText = await flaskResponse.text();
      console.error("❌ Flask API Error Response:", errorText);
      return res.status(500).json({
        success: false,
        message: "Prediction Service failed to respond correctly",
        error: errorText,
      });
    }

    const predictionResult = await flaskResponse.json();
    console.log("✨ Prediction received from Flask API:", predictionResult);

    if (!predictionResult.success) {
      return res.status(500).json({
        success: false,
        message: predictionResult.message || "Prediction failed inside Flask API",
      });
    }

    // =====================================================================
    // SAVE TO MONGODB HISTORY
    // =====================================================================
    const predictionData = {
      image: imageUrl,
      prediction: predictionResult.disease,
      confidence: predictionResult.confidence,
    };
    
    if (req.user) {
      predictionData.userId = req.user._id;
    }

    const savedPrediction = await Prediction.create(predictionData);

    console.log("💾 Prediction saved to MongoDB successfully!");

    // =====================================================================
    // RESPONSE FOR FRONTEND
    // =====================================================================
    return res.status(200).json({
      success: true,
      image: imageUrl,
      disease: predictionResult.disease,
      confidence: predictionResult.confidence,
      data: savedPrediction,
    });

  } catch (error) {
    console.error("❌ Exception in predictDisease:", error);

    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const getHistory = async (req, res) => {
  try {
    const predictions = await Prediction.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: predictions });
  } catch (error) {
    console.error("❌ Exception in getHistory:", error);
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

module.exports = {
  predictDisease,
  getHistory,
};