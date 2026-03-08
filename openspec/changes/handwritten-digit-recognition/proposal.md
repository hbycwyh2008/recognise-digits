## Why

Handwritten digit recognition is a classic introductory project in deep learning. We need to build a complete end-to-end application that allows users to draw digits in a browser and get real-time recognition results. This project combines a CNN model trained on the MNIST dataset with an interactive web frontend, providing an intuitive deep learning experience.

## What Changes

- Build and train a CNN model using PyTorch for high-accuracy classification of handwritten digits (0-9) on the MNIST dataset
- Provide model training scripts supporting training, evaluation, and model export
- Build a Node.js Express REST API backend that loads an ONNX model and provides an inference endpoint
- Develop a frontend interaction page with a Canvas drawing pad where users can write digits directly in the browser
- Display recognition results and confidence probability distribution for each digit in real time

## Capabilities

### New Capabilities
- `model-training`: CNN model definition, MNIST data loading, training pipeline, and model saving
- `inference-api`: Node.js Express backend REST API that receives handwritten image data and returns prediction results
- `web-frontend`: Frontend interaction page with drawing pad, recognition submission, and result display

### Modified Capabilities
<!-- No existing capabilities to modify -->

## Impact

- New Python dependencies: PyTorch, torchvision (model training and ONNX export)
- New Node.js dependencies: express, cors, onnxruntime-node, sharp
- New frontend files: HTML/CSS/JavaScript (pure frontend, no build tools required)
- Project directory structure will include model/, backend/, frontend/ as the three main modules
- MNIST dataset will be automatically downloaded on first training run
