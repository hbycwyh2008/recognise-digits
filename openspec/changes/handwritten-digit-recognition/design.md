## Context

The current workspace is an empty project that needs a handwritten digit recognition system built from scratch. The system consists of a three-layer architecture: deep learning model layer (training and export), backend API layer (model loading and inference service), and frontend interaction layer (user handwriting input and result display). The target users are general users who want to experience deep learning recognition capabilities, requiring no technical background.

## Goals / Non-Goals

**Goals:**
- Train a CNN model with accuracy > 98% for MNIST handwritten digit classification
- Provide a RESTful API endpoint that receives image data and returns prediction results
- Build an interactive handwriting pad interface usable directly in the browser
- Clear project structure, easy to understand and extend

**Non-Goals:**
- No support for letters, Chinese characters, or other non-digit character recognition
- No production-level deployment (no Docker, CI/CD, HTTPS)
- No user authentication or data persistence
- No continuous learning or online training

## Decisions

### 1. Deep Learning Framework: PyTorch

**Choice**: PyTorch  
**Rationale**: PyTorch has an intuitive API, dynamic computation graphs for easy debugging, a rich community ecosystem, and is suitable for teaching and prototyping.  
**Alternative**: TensorFlow/Keras — equally viable but with a more complex API, offering no additional advantage for this project.

### 2. Model Architecture: CNN

**Choice**: Lightweight CNN with two convolutional layers + fully connected layers  
**Rationale**: CNN is the standard choice for image classification tasks. Two convolutional layers are sufficient to achieve >98% accuracy on MNIST, with a small model size and fast inference.  
**Alternative**: Fully connected network — lower accuracy; ResNet or deeper networks — overkill for MNIST.

### 3. Backend Framework: Node.js Express

**Choice**: Express (Node.js)  
**Rationale**: Lightweight, asynchronous non-blocking, suitable for a small service providing a single inference API endpoint. Uses onnxruntime-node to load ONNX format models for inference, and sharp for image preprocessing.  
**Alternative**: Flask (Python) — can directly load PyTorch models but requires Python runtime; Fastify — better performance but less mature ecosystem than Express.

### 4. Frontend: Pure HTML/CSS/JS

**Choice**: Pure frontend (no framework), using HTML5 Canvas API  
**Rationale**: The drawing pad functionality only requires Canvas API, no need to introduce React/Vue or similar frameworks, reducing build complexity.  
**Alternative**: React — adds build steps and dependencies, overkill for a single-page application.

### 5. Image Transfer Format

**Choice**: Frontend converts Canvas content to Base64-encoded PNG, sent via JSON POST  
**Rationale**: Base64 encoding can be directly embedded in JSON request bodies, no need for multipart file uploads, simplifying frontend-backend interaction.

## Risks / Trade-offs

- **[Canvas stroke vs MNIST distribution mismatch]** → Backend preprocessing centers, scales to 28x28, and inverts the image to match the MNIST data distribution as closely as possible
- **[Model file size]** → CNN model file is approximately a few MB, acceptable; MNIST dataset (~60MB) must be downloaded on first training
- **[Cross-origin requests]** → Express uses cors middleware to allow frontend cross-origin API access
- **[ONNX model conversion]** → After PyTorch training, an additional export to ONNX format is required; the conversion step is integrated into the training scripts
