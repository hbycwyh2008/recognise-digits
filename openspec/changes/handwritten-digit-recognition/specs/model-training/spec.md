## ADDED Requirements

### Requirement: CNN Model Definition
The system SHALL define a CNN model with at least two convolutional layers, pooling layers, and fully connected layers, taking 28x28 grayscale images as input and outputting a probability distribution over 10 classes.

#### Scenario: Model structure validation
- **WHEN** a model instance is created and fed a tensor with shape (batch, 1, 28, 28)
- **THEN** the output is a probability distribution tensor with shape (batch, 10)

### Requirement: MNIST Data Loading
The system SHALL use torchvision to load the MNIST training and test sets, and apply standard normalization to the data.

#### Scenario: Dataset loaded successfully
- **WHEN** the data loading module is run
- **THEN** the training set contains 60,000 images, the test set contains 10,000 images, each image is a 28x28 grayscale image

### Requirement: Model Training Pipeline
The system SHALL provide a training script that supports training for a specified number of epochs, outputting loss and accuracy information during training.

#### Scenario: Training completes and reaches target accuracy
- **WHEN** the model is trained with default parameters
- **THEN** the model's accuracy on the test set SHALL be greater than 98%

### Requirement: Model Save and Load
The system SHALL save trained model weights as a .pth file and support loading model weights from the file.

#### Scenario: Model saving
- **WHEN** the save operation is executed after training completes
- **THEN** a .pth model file is generated at the specified path

#### Scenario: Model loading
- **WHEN** model weights are loaded from a .pth file
- **THEN** the loaded model's predictions are consistent with those before saving

### Requirement: ONNX Model Export
The system SHALL provide an export script to convert the trained PyTorch model to ONNX format for loading by the Node.js backend.

#### Scenario: Export ONNX model
- **WHEN** the ONNX export script is run with a trained .pth model file specified
- **THEN** an .onnx model file is generated at the specified path, with input/output dimensions matching the original PyTorch model
