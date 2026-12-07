import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import "./App.css";

function App() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [dominantEmotion, setDominantEmotion] = useState("Loading models...");
  const [modelsLoaded, setModelsLoaded] = useState(false);

  // 1. Load pre-trained models from public/models
  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = "/models";
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
        ]);
        setModelsLoaded(true);
        setDominantEmotion("Starting webcam...");
        startVideo();
      } catch (error) {
        console.error("Error loading models:", error);
        setDominantEmotion("Failed to load models");
      }
    };

    loadModels();
  }, []);

  // 2. Access User Webcam
  const startVideo = () => {
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((stream) => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch((err) => {
        console.error("Webcam access error:", err);
        setDominantEmotion("Camera access denied");
      });
  };

  // 3. Detect faces and emotions in real time
  const handleVideoOnPlay = () => {
    setInterval(async () => {
      if (!videoRef.current || !canvasRef.current || !modelsLoaded) return;

      const video = videoRef.current;
      const canvas = canvasRef.current;

      const displaySize = {
        width: video.width,
        height: video.height,
      };

      faceapi.matchDimensions(canvas, displaySize);

      const detections = await faceapi
        .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();

      const resizedDetections = faceapi.resizeResults(detections, displaySize);

      // Clear previous canvas frame
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw bounding boxes and emotion labels
      faceapi.draw.drawDetections(canvas, resizedDetections);
      faceapi.draw.drawFaceExpressions(canvas, resizedDetections);

      // Extract the highest probability emotion
      if (detections.length > 0) {
        const expressions = detections[0].expressions;
        const maxEmotion = Object.keys(expressions).reduce((a, b) =>
          expressions[a] > expressions[b] ? a : b
        );
        const confidence = (expressions[maxEmotion] * 100).toFixed(1);
        setDominantEmotion(`${maxEmotion} (${confidence}%)`);
      } else {
        setDominantEmotion("No face detected");
      }
    }, 200);
  };

  return (
    <div className="app-container">
      <h1>Real-Time Emotion Tracker Web App</h1>
      <div className="video-wrapper">
        <video
          ref={videoRef}
          autoPlay
          muted
          width="640"
          height="480"
          onPlay={handleVideoOnPlay}
        />
        <canvas ref={canvasRef} width="640" height="480" />
      </div>
      <div className="emotion-badge">
        Dominant Emotion: <span>{dominantEmotion}</span>
      </div>
    </div>
  );
}

export default App;
