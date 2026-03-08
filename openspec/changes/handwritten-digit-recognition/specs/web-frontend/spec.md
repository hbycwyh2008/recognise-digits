## ADDED Requirements

### Requirement: Handwriting Pad
The system SHALL provide an HTML5 Canvas drawing pad where users can write digits using mouse or touch input.

#### Scenario: Mouse drawing
- **WHEN** the user presses the mouse button and drags on the drawing pad
- **THEN** white strokes are displayed in real time on the pad (black background)

#### Scenario: Touch drawing
- **WHEN** the user swipes their finger on the drawing pad on a mobile device
- **THEN** strokes are displayed in real time on the pad, and page scrolling is prevented

### Requirement: Clear Canvas
The system SHALL provide a "Clear" button that clears all content on the drawing pad when clicked.

#### Scenario: Clear canvas content
- **WHEN** the user clicks the "Clear" button
- **THEN** the drawing pad is restored to a blank black background, and the result display area is also reset

### Requirement: Submit for Recognition
The system SHALL provide a "Recognize" button that sends the drawing pad content to the backend API and displays the recognition result when clicked.

#### Scenario: Submit and receive recognition result
- **WHEN** the user writes a digit on the drawing pad and clicks the "Recognize" button
- **THEN** the frontend converts the Canvas content to Base64 PNG, sends it to the backend, and displays the recognized digit

#### Scenario: Submit when canvas is empty
- **WHEN** the user clicks the "Recognize" button while the canvas is empty
- **THEN** the frontend prompts the user to write a digit first

### Requirement: Result Display
The system SHALL display the recognized digit and a confidence probability bar chart for each digit (0-9) on the page.

#### Scenario: Display prediction result
- **WHEN** the backend returns recognition results
- **THEN** the page displays the predicted digit (large font) and a horizontal bar chart showing confidence percentages for digits 0-9

### Requirement: Responsive Layout
The system SHALL ensure the page works properly on both desktop and mobile devices.

#### Scenario: Mobile access
- **WHEN** the user opens the page in a mobile browser
- **THEN** the drawing pad and control buttons adapt to the screen width and are fully operable
