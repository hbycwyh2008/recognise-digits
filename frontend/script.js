const API_URL = "http://localhost:3000/predict";

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const recognizeBtn = document.getElementById("recognizeBtn");
const clearBtn = document.getElementById("clearBtn");
const predictedDigit = document.getElementById("predictedDigit");
const probabilityChart = document.getElementById("probabilityChart");

let isDrawing = false;
let hasDrawn = false;

// Initialize canvas with black background
function clearCanvas() {
  ctx.fillStyle = "#000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  hasDrawn = false;
  predictedDigit.textContent = "?";
  probabilityChart.innerHTML = "";
}

clearCanvas();

// Drawing settings
ctx.strokeStyle = "#fff";
ctx.lineWidth = 12;
ctx.lineCap = "round";
ctx.lineJoin = "round";

// --- Mouse events ---
function getMousePos(e) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  return {
    x: (e.clientX - rect.left) * scaleX,
    y: (e.clientY - rect.top) * scaleY,
  };
}

canvas.addEventListener("mousedown", (e) => {
  isDrawing = true;
  hasDrawn = true;
  const pos = getMousePos(e);
  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y);
});

canvas.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;
  const pos = getMousePos(e);
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();
});

canvas.addEventListener("mouseup", () => { isDrawing = false; });
canvas.addEventListener("mouseleave", () => { isDrawing = false; });

// --- Touch events ---
function getTouchPos(e) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  const touch = e.touches[0];
  return {
    x: (touch.clientX - rect.left) * scaleX,
    y: (touch.clientY - rect.top) * scaleY,
  };
}

canvas.addEventListener("touchstart", (e) => {
  e.preventDefault();
  isDrawing = true;
  hasDrawn = true;
  const pos = getTouchPos(e);
  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y);
}, { passive: false });

canvas.addEventListener("touchmove", (e) => {
  e.preventDefault();
  if (!isDrawing) return;
  const pos = getTouchPos(e);
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();
}, { passive: false });

canvas.addEventListener("touchend", () => { isDrawing = false; });

// --- Clear ---
clearBtn.addEventListener("click", clearCanvas);

// --- Recognize ---
function isCanvasBlank() {
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    // Check if any pixel is not black
    if (data[i] > 10 || data[i + 1] > 10 || data[i + 2] > 10) {
      return false;
    }
  }
  return true;
}

function renderProbabilities(probabilities, predicted) {
  probabilityChart.innerHTML = "";
  for (let i = 0; i < 10; i++) {
    const pct = (probabilities[i] * 100).toFixed(1);
    const row = document.createElement("div");
    row.className = "prob-row" + (i === predicted ? " highlight" : "");
    row.innerHTML =
      `<span class="prob-label">${i}</span>` +
      `<div class="prob-bar-bg"><div class="prob-bar" style="width:${pct}%"></div></div>` +
      `<span class="prob-value">${pct}%</span>`;
    probabilityChart.appendChild(row);
  }
}

recognizeBtn.addEventListener("click", async () => {
  if (!hasDrawn || isCanvasBlank()) {
    predictedDigit.textContent = "?";
    probabilityChart.innerHTML = '<p style="color:#888">Please draw a digit first</p>';
    return;
  }

  recognizeBtn.disabled = true;
  recognizeBtn.textContent = "Recognizing...";

  try {
    const imageData = canvas.toDataURL("image/png");
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: imageData }),
    });

    if (!response.ok) {
      throw new Error("Server error");
    }

    const result = await response.json();
    predictedDigit.textContent = result.predicted_digit;
    renderProbabilities(result.probabilities, result.predicted_digit);
  } catch (err) {
    predictedDigit.textContent = "!";
    probabilityChart.innerHTML = '<p style="color:#e94560">Recognition failed. Please make sure the backend server is running.</p>';
  } finally {
    recognizeBtn.disabled = false;
    recognizeBtn.textContent = "Recognize";
  }
});
