## 1. Project Initialization

- [x] 1.1 Create project directory structure (model/, backend/, frontend/)
- [x] 1.2 Create requirements.txt with torch, torchvision, onnx dependencies
- [x] 1.3 Initialize npm project in backend/, install express, cors, onnxruntime-node, sharp dependencies

## 2. CNN Model Development

- [x] 2.1 Define CNN model class in model/network.py (two conv layers + pooling + fully connected, input 1x28x28, output 10 classes)
- [x] 2.2 Implement training script in model/train.py: MNIST data loading, training loop, test evaluation, save model to model/mnist_cnn.pth
- [x] 2.3 Implement ONNX export script in model/export_onnx.py: load .pth weights and export to model/mnist_cnn.onnx

## 3. Backend API Development

- [x] 3.1 Implement Express app in backend/app.js: load ONNX model at startup using onnxruntime-node, POST /predict endpoint receives Base64 image and returns prediction results
- [x] 3.2 Implement image preprocessing in backend/app.js: Base64 decoding, grayscale conversion using sharp, resize to 28x28, normalization
- [x] 3.3 Configure cors middleware for cross-origin requests

## 4. Frontend Page Development

- [x] 4.1 Create page structure in frontend/index.html: Canvas drawing pad, Recognize/Clear buttons, result display area
- [x] 4.2 Implement styles in frontend/style.css: dark drawing pad, responsive layout, probability bar chart styles
- [x] 4.3 Implement Canvas event bindings in frontend/script.js: mouse drawing, touch drawing
- [x] 4.4 Implement recognition logic in frontend/script.js: Canvas to Base64, call backend API, display predicted digit and probability bar chart
- [x] 4.5 Implement clear functionality and blank canvas detection in frontend/script.js

## 5. Integration & Verification

- [x] 5.1 Run model training script, verify test set accuracy > 98%
- [x] 5.2 Run ONNX export script, generate .onnx model file
- [x] 5.3 Start Express backend service, test /predict endpoint using curl or Postman
- [ ] 5.4 Open frontend page, end-to-end test of the complete handwriting recognition flow
