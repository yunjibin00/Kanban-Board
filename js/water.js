import { WATER_MESSAGES } from "./constants.js";

let currentIndex = 0;

const waterMessageEl = document.querySelector(".jw-water-message");
const waterChangeBtn = document.querySelector(".jw-water-change-btn");

function renderWaterMessage() {
  if (!waterMessageEl) return;
  waterMessageEl.innerHTML = WATER_MESSAGES[currentIndex];
}

function handleWaterChange() {
  currentIndex = (currentIndex + 1) % WATER_MESSAGES.length;
  renderWaterMessage();
}

renderWaterMessage();

if (waterChangeBtn) {
  waterChangeBtn.addEventListener("click", handleWaterChange);
}
