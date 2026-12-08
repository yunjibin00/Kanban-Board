import { INITIAL_SECONDS } from "./constants.js";

const minutesEl = document.querySelector(".jw-timer-minutes");
const secondsEl = document.querySelector(".jw-timer-seconds");
const messageEl = document.querySelector(".jw-timer-message");
const startBtn = document.querySelector(".jw-timer-start-btn");
const resetBtn = document.querySelector(".jw-timer-reset-btn");

let remainingSeconds = INITIAL_SECONDS;
let timerId = null;
let isRunning = false;

function renderTimer() {
  const mins = Math.floor(remainingSeconds / 60);
  const secs = remainingSeconds % 60;

  minutesEl.textContent = String(mins).padStart(2, "0");
  secondsEl.textContent = String(secs).padStart(2, "0");
}
function startTimer() {
  if (isRunning) return;

  isRunning = true;
  startBtn.textContent = "일시정지";
  startBtn.dataset.action = "pause";
  messageEl.textContent = "집중 모드가 진행 중이에요.";

  timerId = setInterval(() => {
    if (remainingSeconds > 0) {
      remainingSeconds -= 1;
      renderTimer();
    } else {
      clearInterval(timerId);
      timerId = null;
      isRunning = false;
      startBtn.textContent = "시작";
      startBtn.dataset.action = "start";
      messageEl.textContent = "25분 집중을 마쳤어요! 잠시 쉬어가세요.";
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerId);
  timerId = null;
  isRunning = false;
  startBtn.textContent = "시작";
  startBtn.dataset.action = "start";
  messageEl.textContent = "타이머를 잠시 멈췄어요.";
}

function resetTimer() {
  clearInterval(timerId);
  timerId = null;
  isRunning = false;
  remainingSeconds = INITIAL_SECONDS;

  startBtn.textContent = "시작";
  startBtn.dataset.action = "start";
  messageEl.textContent = "지금은 한 가지 일에 집중할 시간이에요.";
  renderTimer();
}

startBtn.addEventListener("click", () => {
  if (isRunning) {
    pauseTimer();
  } else {
    startTimer();
  }
});

resetBtn.addEventListener("click", resetTimer);

// 초기 화면 렌더링
renderTimer();
