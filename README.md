# Handwritten Digit Recognition

A deep learning project that recognizes handwritten digits (0-9) using a CNN model trained on the MNIST dataset, with a web-based interactive drawing pad.

## Features

- **CNN Model**: PyTorch CNN trained on MNIST with >99% test accuracy
- **REST API**: Node.js Express backend with ONNX Runtime inference
- **Web Frontend**: Interactive Canvas drawing pad with real-time recognition and probability bar chart

## Project Structure

```
model/          - PyTorch CNN model training and ONNX export
backend/        - Express server with inference API
frontend/       - HTML/CSS/JS drawing interface
```

## Quick Start

### 1. Train the Model (optional — pre-trained ONNX model included)

```bash
pip install torch torchvision onnx
cd model
python train.py
python export_onnx.py
```

### 2. Start the Server

```bash
cd backend
npm install
npm start
```

### 3. Use the App

Open `http://localhost:3000` in your browser. Draw a digit and click **Recognize**.

## Deployment

This app is configured for one-click deployment on **Render**:

1. Connect your GitHub repo on [render.com](https://render.com)
2. Create a **Web Service** with:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
3. The app will be live at your Render URL

## Tech Stack

- **Model**: PyTorch, MNIST, ONNX
- **Backend**: Node.js, Express, onnxruntime-node, sharp
- **Frontend**: HTML5 Canvas, vanilla JavaScript
