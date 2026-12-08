const WATER_MESSAGES = [
  "작은 물방울이 모여<br />큰 나무를 키워요.<br />오늘 한 개면 충분해요.",
  "위대한 일은<br />작은 일들이 모여<br />이루어진다.", // 승호 //
  "모든 것에는<br />때가 있다.<br />Omnia Tempus Habent.", // 지빈 //
  "물 좀<br />주세요<br />-새싹-", // 혜란 튜터님 //
  "어제보다 나은<br />오늘을 만드는 것,<br />그것이 진정한 성장이다.", // 재웅 //
];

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
