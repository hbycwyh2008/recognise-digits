## ADDED Requirements

### Requirement: Inference API Endpoint
The system SHALL provide a POST /predict endpoint that accepts Base64-encoded PNG image data and returns the predicted digit along with class probability distribution.

#### Scenario: Successfully recognize a handwritten digit
- **WHEN** the client sends a POST request to /predict containing a Base64-encoded handwritten digit image
- **THEN** the server returns a JSON response containing predicted_digit (integer 0-9) and probabilities (array of length 10)

#### Scenario: Invalid image data
- **WHEN** the client sends invalid or empty image data to /predict
- **THEN** the server returns a 400 status code with an error message

### Requirement: Image Preprocessing
The system SHALL preprocess received images: convert to grayscale, resize to 28x28, and normalize to match the MNIST data distribution.

#### Scenario: Canvas image preprocessing
- **WHEN** a Base64 PNG image from the frontend Canvas is received
- **THEN** the image is converted to a 28x28 grayscale image with pixel values normalized to the MNIST-consistent range

### Requirement: CORS Support
The system SHALL enable CORS to allow frontend pages to access the API from different ports.

#### Scenario: Cross-origin request succeeds
- **WHEN** the frontend makes a request to the backend API from a different port
- **THEN** the request completes successfully without CORS errors

### Requirement: Model Loading
The system SHALL load the pre-trained .onnx model file using onnxruntime-node at startup, and exit with an error if the model file does not exist.

#### Scenario: Model loads successfully at startup
- **WHEN** the Express backend service starts and the ONNX model file exists
- **THEN** the model is successfully loaded into an ONNX Runtime session and the API can process requests

#### Scenario: Model file missing
- **WHEN** the Express backend service starts but the ONNX model file does not exist
- **THEN** the service outputs an error message and exits
