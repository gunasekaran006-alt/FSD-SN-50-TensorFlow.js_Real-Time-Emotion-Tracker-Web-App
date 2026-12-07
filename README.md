# FSD-SN-50: TensorFlow.js Real-Time Emotion Tracker Web App

A real-time facial emotion detection web application built with **React**, **TensorFlow.js**, and **face-api.js**. It detects faces from a live webcam stream, draws bounding boxes, and displays the dominant facial expression in real time directly in the browser.

## Key Features
- **Client-Side Inference:** Runs deep learning models directly in the browser using WebGL acceleration without requiring a backend ML server.
- **Privacy-First Architecture:** All webcam frames are processed locally on the user's device; no video or image data is uploaded to any server.
- **Real-Time Emotion Detection:** Uses `TinyFaceDetector` for lightweight, fast face detection and `FaceExpressionNet` to classify expressions (`happy`, `sad`, `angry`, `surprised`, `neutral`, `disgusted`, `fearful`).
- **Live Visual Overlays:** Renders bounding boxes, confidence scores, and the dominant emotion label in real time.

## Tech Stack
- **Frontend:** React (Vite)
- **Machine Learning:** TensorFlow.js, face-api.js
- **Styling:** CSS3

## Folder Structure
```text
FSD-SN-50-TensorFlow.js_Real-Time Emotion Tracker Web App/
├── public/
│   └── models/
│       ├── face_expression_model-shard1
│       ├── face_expression_model-weights_manifest.json
│       ├── tiny_face_detector_model-shard1
│       └── tiny_face_detector_model-weights_manifest.json
├── src/
│   ├── App.css
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── README.md
```

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd "FSD-SN-50-TensorFlow.js_Real-Time Emotion Tracker Web App"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. Open `http://localhost:5173` in your browser and allow webcam permissions.
