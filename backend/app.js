const express = require("express");
const cors = require("cors");
const ort = require("onnxruntime-node");
const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;
const MODEL_PATH = path.join(__dirname, "..", "model", "mnist_cnn.onnx");

// MNIST normalization constants
const MEAN = 0.1307;
const STD = 0.3081;

let session = null;

app.use(cors());
app.use(express.json({ limit: "5mb" }));

// Serve frontend static files
app.use(express.static(path.join(__dirname, "..", "frontend")));

async function preprocessImage(base64Data) {
  // Strip data URL prefix if present
  const base64Clean = base64Data.replace(/^data:image\/\w+;base64,/, "");
  const imageBuffer = Buffer.from(base64Clean, "base64");

  // Convert to 28x28 grayscale using sharp
  const { data, info } = await sharp(imageBuffer)
    .grayscale()
    .resize(28, 28, { fit: "contain", background: { r: 0, g: 0, b: 0 } })
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Normalize pixel values to match MNIST distribution
  const float32Data = new Float32Array(28 * 28);
  for (let i = 0; i < data.length; i++) {
    float32Data[i] = (data[i] / 255.0 - MEAN) / STD;
  }

  return new ort.Tensor("float32", float32Data, [1, 1, 28, 28]);
}

function softmax(arr) {
  const max = Math.max(...arr);
  const exps = arr.map((v) => Math.exp(v - max));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((v) => v / sum);
}

app.post("/predict", async (req, res) => {
  const { image } = req.body;

  if (!image) {
    return res.status(400).json({ error: "No image data provided" });
  }

  try {
    const inputTensor = await preprocessImage(image);
    const results = await session.run({ input: inputTensor });
    const output = results.output.data;

    const probabilities = softmax(Array.from(output));
    const predictedDigit = probabilities.indexOf(Math.max(...probabilities));

    res.json({
      predicted_digit: predictedDigit,
      probabilities: probabilities.map((p) => Math.round(p * 10000) / 10000),
    });
  } catch (err) {
    console.error("Prediction error:", err.message);
    res.status(400).json({ error: "Failed to process image" });
  }
});

async function start() {
  if (!fs.existsSync(MODEL_PATH)) {
    console.error(`Model file not found: ${MODEL_PATH}`);
    console.error("Please train the model first: cd model && python train.py && python export_onnx.py");
    process.exit(1);
  }

  session = await ort.InferenceSession.create(MODEL_PATH);
  console.log("ONNX model loaded successfully");

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

start();
