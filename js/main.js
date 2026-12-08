import "./theme.js";
import "./profile.js";
import "./timer.js";
import "./water.js";
import "./todos.js";
/* =========================
   LED 팩맨 글자 먹기
========================= */

(() => {
  const board = document.querySelector(".led-board");

  if (!board) return;

  const text = board.querySelector(".led-text");
  const pacman = board.querySelector(".pacman");

  if (!text || !pacman) return;

  // 기존 문구 저장
  const message = text.textContent;

  // 글자를 하나씩 span으로 분리
  text.replaceChildren(
    ...Array.from(message, (char) => {
      const span = document.createElement("span");
      span.textContent = char === " " ? "\u00a0" : char;
      return span;
    }),
  );

  const letters = text.querySelectorAll("span");

  let startTime = null;
  const duration = 5000;

  function animatePacman(timestamp) {
    if (!startTime) startTime = timestamp;

    // 애니메이션 진행률
    const progress = ((timestamp - startTime) % duration) / duration;

    const boardWidth = board.clientWidth;
    const pacmanWidth = pacman.offsetWidth;

    // 팩맨 왼쪽에서 오른쪽으로 이동
    const pacmanX = -pacmanWidth + (boardWidth + pacmanWidth) * progress;

    pacman.style.left = `${pacmanX}px`;

    // 팩맨 중심 위치
    const pacmanCenter = pacmanX + pacmanWidth / 2;
    const boardRect = board.getBoundingClientRect();

    // 팩맨이 지나간 글자 확인
    letters.forEach((letter) => {
      const rect = letter.getBoundingClientRect();

      const letterCenter = rect.left - boardRect.left + rect.width / 2;

      // 팩맨이 글자를 먹었는지 확인
      if (pacmanCenter > letterCenter) {
        if (!letter.classList.contains("eaten")) {
          letter.classList.add("eaten");

          // 글자 위치 계산
          const letterY = rect.top - boardRect.top + rect.height / 2;

          // 픽셀 조각 5개 생성
          for (let i = 0; i < 5; i++) {
            const particle = document.createElement("div");

            particle.className = "pixel-particle";

            particle.style.left = `${letterCenter - 3}px`;
            particle.style.top = `${letterY - 3}px`;

            // 조각이 튀어나갈 방향 설정
            particle.style.setProperty(
              "--dx",
              `${(Math.random() - 0.5) * 50}px`,
            );

            particle.style.setProperty(
              "--dy",
              `${(Math.random() - 0.5) * 40}px`,
            );

            board.appendChild(particle);

            // 애니메이션 종료 후 제거
            particle.addEventListener("animationend", () => {
              particle.remove();
            });
          }
        }
      } else {
        letter.classList.remove("eaten");
      }
    });

    requestAnimationFrame(animatePacman);
  }

  requestAnimationFrame(animatePacman);
})();

//소영쓰 영역 끝//
