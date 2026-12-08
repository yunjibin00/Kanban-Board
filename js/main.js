import "./theme.js";
import "./profile.js";
import "./timer.js";
import "./water.js";
import "./todos.js";
// 지빈시작

// 다크모드 시작

const THEME_KEY = "JARANA_v1:theme";

const themeBtn = document.querySelector("#themeBtn");
const root = document.documentElement;

if (localStorage.getItem(THEME_KEY) === "dark") {
  root.setAttribute("data-theme", "dark");
}

themeBtn.addEventListener("click", () => {
  if (root.getAttribute("data-theme") === "dark") {
    root.removeAttribute("data-theme");
    localStorage.setItem(THEME_KEY, "light");
  } else {
    root.setAttribute("data-theme", "dark");
    localStorage.setItem(THEME_KEY, "dark");
  }
});

// 다크모드 끝

const NICKNAME_LIST_KEY = "JARANA_v1:localstorage_nickname_key";
const CURRENT_NICKNAME_KEY = "JARANA_v1:sessionstorage_nickname_key";

const COLOR_KEY = "JARANA_v1:profile_color";

const PROFILE_COLORS = {
  lime: "#d4f36b",
  mint: "#bfe8d3",
  sky: "#cbe2f5",
  peach: "#fdd8c6",
  lavender: "#dcd3f2",
};

let userColor = localStorage.getItem(COLOR_KEY) || "lime";

let userName = sessionStorage.getItem(CURRENT_NICKNAME_KEY) || "새싹";

const profileAvatar = document.querySelector("#profileAvatar");
const profileName = document.querySelector("#profileName");

profileName.textContent = userName;
profileAvatar.textContent = userName[0];
profileAvatar.style.backgroundColor = PROFILE_COLORS[userColor];

const profileBtn = document.querySelector("#profileBtn");
const profileModal = document.querySelector("#profileModal");
const modalAvatar = document.querySelector("#modalAvatar");
const modalName = document.querySelector("#modalName");
const modalNicknameInput = document.querySelector("#modalNicknameInput");
const modalNicknameCount = document.querySelector("#modalNicknameCount");
const colorInputs = document.querySelectorAll('input[name="profileColor"]');

function updateModalCount() {
  modalNicknameCount.textContent = `${modalNicknameInput.value.length}/${modalNicknameInput.maxLength}자`;
}

function openModal() {
  modalName.textContent = userName;
  modalAvatar.textContent = userName[0];
  modalAvatar.style.backgroundColor = PROFILE_COLORS[userColor];
  modalNicknameInput.value = userName;
  updateModalCount();

  colorInputs.forEach((input) => {
    input.checked = input.value === userColor;
  });

  profileModal.classList.remove("is-hidden");
  profileBtn.setAttribute("aria-expanded", "true");
}

function closeModal() {
  profileModal.classList.add("is-hidden");
  profileBtn.setAttribute("aria-expanded", "false");
  profileBtn.focus();
}

profileBtn.addEventListener("click", openModal);

profileModal.addEventListener("click", (event) => {
  if (event.target === profileModal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !profileModal.classList.contains("is-hidden")) {
    closeModal();
  }
});

modalNicknameInput.addEventListener("input", updateModalCount);

colorInputs.forEach((input) => {
  input.addEventListener("change", () => {
    modalAvatar.style.backgroundColor = PROFILE_COLORS[input.value];
  });
});

function validValue(value) {
  try {
    // 입력값이 문자열이 아닐때
    if (typeof value !== "string") {
      throw new Error("문자열만 입력할 수 있습니다.");
    }

    // 입력값이 없을 때
    if (value.length === 0) {
      throw new Error("닉네임을 입력하세요.");
    }

    // 입력값에 공백이 포함됐을때
    if (/\s/.test(value)) {
      throw new Error("공백은 포함할 수 없습니다.");
    }

    // 닉네임의 길이가 5자 초과일때
    if ([...value].length > 5) {
      throw new Error("5자 이하로 입력해주세요.");
    }

    // 한글이나 영문이 아닐때
    if (!/^[가-힣a-zA-Z]+$/.test(value)) {
      throw new Error("완성된 한글과 영문만 입력해주세요.");
    }

    return value;
  } catch (error) {
    return error;
  }
}

const profileSaveBtn = document.querySelector("#profileSaveBtn");

profileSaveBtn.addEventListener("click", () => {
  const newName = modalNicknameInput.value;
  const result = validValue(newName);
  if (result instanceof Error) {
    alert(result.message);
    modalNicknameInput.focus();
    return;
  }

  userName = newName;
  sessionStorage.setItem(CURRENT_NICKNAME_KEY, userName);

  const nicknameList =
    JSON.parse(localStorage.getItem(NICKNAME_LIST_KEY)) || [];
  if (!nicknameList.includes(userName)) {
    nicknameList.push(userName);
    localStorage.setItem(NICKNAME_LIST_KEY, JSON.stringify(nicknameList));
  }

  profileName.textContent = userName;
  profileAvatar.textContent = userName[0];

  const checkedColor = document.querySelector(
    'input[name="profileColor"]:checked',
  );
  userColor = checkedColor.value;
  localStorage.setItem(COLOR_KEY, userColor);
  profileAvatar.style.backgroundColor = PROFILE_COLORS[userColor];

  closeModal();
});
// 지빈 끝

//소영쓰 영역//

// 각 목록의 원래 카드 구조 보관하기
const cardTemplates = new Map();

document.querySelectorAll(".task-list").forEach(function (list) {
  const firstCard = list.querySelector(".task-card");

  if (firstCard) {
    cardTemplates.set(list, firstCard.cloneNode(true));
  }
});

const addBtns = document.querySelectorAll(".seed-btn");

// 씨앗 심기 모달 생성
const addModal = document.createElement("div");
addModal.className = "edit-modal";

addModal.innerHTML = `
  <div class="edit-modal-content">
    <h2>새로운 할 일 심기 🌱</h2>

    <input
      type="text"
      id="add-title"
      placeholder="할 일 제목을 입력하세요"
    >

    <textarea
      id="add-description"
      placeholder="상세 내용을 입력하세요"
      style="
        display: block;
        width: 100%;
        min-height: 150px;
        resize: vertical;
        box-sizing: border-box;
      "
    ></textarea>

    <div class="edit-modal-buttons">
      <button type="button" id="add-cancel">취소</button>
      <button type="button" id="add-confirm">씨앗 심기</button>
    </div>
  </div>
`;

document.body.appendChild(addModal);

// 입력 안내 모달 생성
const alertModal = document.createElement("div");
alertModal.className = "edit-modal";

alertModal.innerHTML = `
  <div class="edit-modal-content alert-content">
    <div class="alert-icon">🌱</div>
    <h2>씨앗의 이름을 먼저 정해주세요.</h2>

    <div class="edit-modal-buttons">
      <button type="button" id="alert-confirm">확인</button>
    </div>
  </div>
`;

document.body.appendChild(alertModal);
console.log("알림 모달 생성 코드 실행됨!");

alertModal
  .querySelector("#alert-confirm")
  .addEventListener("click", function () {
    alertModal.style.display = "none";
    addTitle.focus();
  });

const addTitle = addModal.querySelector("#add-title");
const addDescription = addModal.querySelector("#add-description");
const addConfirm = addModal.querySelector("#add-confirm");

let selectedTaskList = null;
let selectedAddBtn = null;

// 씨앗 심기 버튼 클릭
addBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    selectedTaskList = btn.closest(".task-list");
    selectedAddBtn = btn;

    const column = selectedTaskList.closest(".seed, .sprout, .tree");

    if (column.classList.contains("seed")) {
      addConfirm.style.backgroundColor = "#F2EBDD";
      addConfirm.style.borderColor = "#F2EBDD";
      addConfirm.style.color = "#8a5a00";
    } else if (column.classList.contains("sprout")) {
      addConfirm.style.backgroundColor = "#E3F0D5";
      addConfirm.style.borderColor = "#E3F0D5";
      addConfirm.style.color = "#3d7a2a";
    } else {
      addConfirm.style.backgroundColor = "#D6E8DC";
      addConfirm.style.borderColor = "#D6E8DC";
      addConfirm.style.color = "#1f5c45";
    }

    addTitle.value = "";
    addDescription.value = "";

    addModal.style.display = "flex";
    addTitle.focus();
  });
});

// 취소 버튼
addModal.querySelector("#add-cancel").addEventListener("click", function () {
  addModal.style.display = "none";
});

// 씨앗 심기 확인 버튼
addModal.querySelector("#add-confirm").addEventListener("click", function () {
  const title = addTitle.value.trim();
  const description = addDescription.value.trim();

  if (title === "") {
    alertModal.style.display = "flex";
    addTitle.focus();
    return;
  }

  const existingCard = selectedTaskList.querySelector(".task-card");

  const newCard = existingCard
    ? existingCard.cloneNode(true)
    : cardTemplates.get(selectedTaskList).cloneNode(true);

  newCard.querySelector("h3").textContent = title;

  newCard.querySelector(".description").textContent =
    description || "상세 내용이 없습니다.";

  const emptyMessage = selectedTaskList.querySelector(".empty-message");

  if (emptyMessage) {
    emptyMessage.remove();
  }

  const firstCard = selectedTaskList.querySelector(".task-card");

  if (firstCard) {
    selectedTaskList.insertBefore(newCard, firstCard);
  } else {
    selectedTaskList.insertBefore(newCard, selectedAddBtn);
  }

  addModal.style.display = "none";

  updateCount();
  checkEmptyMessage();
});

checkEmptyMessage();
let todoCount = 0;

todoCount = todoCount + 1;
todoCount = todoCount + 1;
todoCount = todoCount + 1;

console.log(todoCount);

console.log(todoCount);

function updateCount() {
  const seedCards = document.querySelectorAll(".seed .task-card");
  const sproutCards = document.querySelectorAll(".sprout .task-card");
  const treeCards = document.querySelectorAll(".tree .task-card");

  document.querySelector("#seed-count").textContent = seedCards.length;
  document.querySelector("#sprout-count").textContent = sproutCards.length;
  document.querySelector("#tree-count").textContent = treeCards.length;
}

updateCount();

const editBtns = document.querySelectorAll(".edit-btn");

let currentCard = null;

// 수정 팝업 생성
const editModal = document.createElement("div");
editModal.className = "edit-modal";

editModal.innerHTML = `
  <div class="edit-modal-content">
    <h2>할 일 수정하기</h2>

    <input
      type="text"
      id="edit-title"
      placeholder="제목을 입력하세요"
    >

    <textarea
      id="edit-description"
      placeholder="상세 내용을 입력하세요"
      style="
        display: block;
        width: 100%;
        min-height: 150px;
        resize: vertical;
        text-align: left;
        letter-spacing: 0;
        word-spacing: 0;
        font-family: 'Noto Sans KR', sans-serif;
        font-size: 14px;
        line-height: 1.5;
        box-sizing: border-box;
      "
    ></textarea>

    <div class="edit-modal-buttons">
      <button id="edit-cancel">취소</button>
      <button id="edit-save">저장</button>
    </div>
  </div>
`;

document.body.appendChild(editModal);

const editTitle = editModal.querySelector("#edit-title");
const editDescription = editModal.querySelector("#edit-description");

// 수정 버튼 클릭
editBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    currentCard = btn.closest(".task-card");

    // 기존 제목 불러오기
    editTitle.value = currentCard.querySelector("h3").textContent;

    // 기존 상세내용 불러오기
    editDescription.value = currentCard
      .querySelector(".description")
      .textContent.replace(/^[\s\u00a0]+|[\s\u00a0]+$/g, "")
      .replace(/[\t\n\r]+/g, " ");

    editModal.style.display = "flex";
  });
});

// 취소 버튼
editModal.querySelector("#edit-cancel").addEventListener("click", function () {
  editModal.style.display = "none";
});

// 저장 버튼
editModal.querySelector("#edit-save").addEventListener("click", function () {
  if (editTitle.value.trim() === "") {
    alert("제목을 입력하세요.");
    return;
  }

  // 제목 저장
  currentCard.querySelector("h3").textContent = editTitle.value.trim();

  // 상세내용 저장
  currentCard.querySelector(".description").textContent = editDescription.value
    .replace(/^[\s\u00a0]+|[\s\u00a0]+$/g, "")
    .replace(/[\t\n\r]+/g, " ");

  editModal.style.display = "none";
});

// 삭제 확인 모달 생성
const deleteModal = document.createElement("div");
deleteModal.className = "edit-modal";

deleteModal.innerHTML = `
  <div class="edit-modal-content">
    <h2>할 일을 삭제할까요?</h2>

    <div class="edit-modal-buttons">
      <button type="button" id="delete-cancel">취소</button>
      <button type="button" id="delete-confirm">삭제</button>
    </div>
  </div>
`;

document.body.appendChild(deleteModal);

let deleteTargetCard = null;

// 삭제 버튼 클릭
document.addEventListener("click", function (e) {
  const deleteBtn = e.target.closest(".delete-btn");

  if (!deleteBtn) return;

  deleteTargetCard = deleteBtn.closest(".task-card");

  if (deleteTargetCard) {
    deleteModal.style.display = "flex";
  }
});

// 취소 버튼
deleteModal
  .querySelector("#delete-cancel")
  .addEventListener("click", function () {
    deleteModal.style.display = "none";
    deleteTargetCard = null;
  });

// 삭제 확인 버튼
deleteModal
  .querySelector("#delete-confirm")
  .addEventListener("click", function () {
    if (deleteTargetCard) {
      deleteTargetCard.remove();
      updateCount();
      checkEmptyMessage();
    }

    deleteModal.style.display = "none";
    deleteTargetCard = null;
  });

// 검색 및 필터 기능
const searchInput = document.querySelector('input[name="search"]');
const categoryFilter = document.querySelector('select[name="category"]');
const priorityFilter = document.querySelector('select[name="priority"]');
const sortFilter = document.querySelector('select[name="sort"]');
const resetbtn = document.querySelector(".reset-btn");

function filterCards() {
  const keyword = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;
  const priority = priorityFilter.value;

  const cards = document.querySelectorAll(".task-card");

  cards.forEach(function (card) {
    const title = card.querySelector("h3").textContent.toLowerCase();
    const description = card
      .querySelector(".description")
      .textContent.toLowerCase();

    const categoryText = card.querySelector(
      ".task-badges span:first-child",
    ).textContent;

    const priorityElement = card.querySelector(".high, .medium, .low");

    const priorityText = priorityElement.classList.contains("high")
      ? "high"
      : priorityElement.classList.contains("medium")
        ? "medium"
        : "low";

    const matchKeyword =
      title.includes(keyword) || description.includes(keyword);

    const matchCategory =
      category === "" ||
      (category === "project" && categoryText.includes("프로젝트")) ||
      (category === "design" && categoryText.includes("디자인")) ||
      (category === "development" && categoryText.includes("개발"));

    const matchPriority = priority === "" || priority === priorityText;

    card.style.display =
      matchKeyword && matchCategory && matchPriority ? "" : "none";
  });

  sortCards();
}

// 정렬 기능
function sortCards() {
  const order = sortFilter.value;

  document.querySelectorAll(".task-list").forEach(function (list) {
    const cards = Array.from(list.querySelectorAll(".task-card"));

    cards.reverse();

    cards.forEach(function (card) {
      list.insertBefore(card, list.querySelector(".seed-btn"));
    });
  });
}

// 검색 및 필터 변경 감지
searchInput.addEventListener("input", filterCards);
categoryFilter.addEventListener("change", filterCards);
priorityFilter.addEventListener("change", filterCards);
sortFilter.addEventListener("change", filterCards);

// 초기화 버튼
resetbtn?.addEventListener("click", function () {
  searchInput.value = "";
  categoryFilter.value = "";
  priorityFilter.value = "";
  sortFilter.value = "latest";

  filterCards();
});

// 빈 박스 안내 문구
function checkEmptyMessage() {
  document.querySelectorAll(".task-list").forEach(function (list) {
    const cards = list.querySelectorAll(".task-card");
    let message = list.querySelector(".empty-message");

    if (cards.length === 0) {
      if (!message) {
        message = document.createElement("div");
        message.className = "empty-message";

        message.innerHTML = `
          <strong>아직 심은 씨앗이 없어요</strong>
          <span>오늘의 작은 할 일을 첫 씨앗으로 심어보세요.</span>
        `;

        list.insertBefore(message, list.querySelector(".seed-btn"));
      }
    } else {
      if (message) {
        message.remove();
      }
    }
  });
}
checkEmptyMessage();
console.log("커스텀 드롭다운 코드 실행됨");

// 커스텀 드롭다운
const dropdownStyle = document.createElement("style");

dropdownStyle.textContent = `
  .dropdown-menu {
    position: fixed;
    z-index: 51;
    display: flex;
    flex-direction: column;
    width: var(--menu-width);
    max-height: 220px;
    overflow-y: auto;
    padding: 6px;
    background: white;
    border: 1px solid #e2eadb;
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(40,70,30,.12);
    box-sizing: border-box;
  }

 .dropdown-menu button {
  padding: 7px 10px;
  border: 0;
  border-radius: 7px;
  background: white;
  color: #35443a;
  font-size: 12px;
  text-align: left;
  cursor: pointer;
}

  .dropdown-menu button:hover {
    background: #f0f5e9;
  }

  .dropdown-click {
    position: fixed;
    z-index: 50;
    background: transparent;
    border: 0;
    cursor: pointer;
  }
`;

document.head.appendChild(dropdownStyle);

let currentMenu = null;
let currentSelect = null;

function closeDropdown() {
  currentMenu?.remove();
  currentMenu = null;
  currentSelect = null;
}

function initDropdown(select) {
  if (select.dataset.dropdownReady) return;
  select.dataset.dropdownReady = "true";

  const clickArea = document.createElement("button");
  clickArea.className = "dropdown-click";
  clickArea.type = "button";
  document.body.appendChild(clickArea);

  function position() {
    const rect = select.getBoundingClientRect();

    clickArea.style.top = rect.top + "px";
    clickArea.style.left = rect.left + "px";
    clickArea.style.width = rect.width + "px";
    clickArea.style.height = rect.height + "px";

    if (currentMenu && currentSelect === select) {
      currentMenu.style.top = rect.bottom + "px";
      currentMenu.style.left = rect.left + "px";
    }
  }

  position();
  window.addEventListener("scroll", position, true);
  window.addEventListener("resize", position);

  clickArea.addEventListener("click", function () {
    closeDropdown();
    currentSelect = select;

    const rect = select.getBoundingClientRect();

    const menu = document.createElement("div");
    menu.className = "dropdown-menu";
    menu.style.setProperty("--menu-width", rect.width + "px");
    menu.style.top = rect.bottom + "px";
    menu.style.left = rect.left + "px";

    [...select.options].forEach((option) => {
      const item = document.createElement("button");
      item.type = "button";
      item.textContent = option.textContent;

      item.addEventListener("click", () => {
        select.value = option.value;
        select.dispatchEvent(new Event("change", { bubbles: true }));
        closeDropdown();
      });

      menu.appendChild(item);
    });

    document.body.appendChild(menu);
    currentMenu = menu;
  });
}

function setupDropdowns() {
  document
    .querySelectorAll(".filter-select, .status-select")
    .forEach(initDropdown);
}

setupDropdowns();

new MutationObserver(setupDropdowns).observe(document.body, {
  childList: true,
  subtree: true,
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".dropdown-menu, .dropdown-click")) {
    closeDropdown();
  }
});

function position() {
  const rect = select.getBoundingClientRect();

  clickArea.style.top = rect.top + "px";
  clickArea.style.left = rect.left + "px";
  clickArea.style.width = rect.width + "px";
  clickArea.style.height = rect.height + "px";

  if (currentMenu && currentMenu.dataset.target === select.dataset.dropdownId) {
    currentMenu.style.top = rect.bottom + "px";
    currentMenu.style.left = rect.left + "px";
  }
}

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

// 재웅 시작 //
const INITIAL_SECONDS = 25 * 60;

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

const GROW_STAGES = {
  empty: {
    label: "빈 화분 단계",
    imgSrc: "./images/stage-empty.svg", // 빈 화분 이미지 경로
    imgAlt: "빈 화분 이미지",
  },
  seed: {
    label: "씨앗 단계",
    imgSrc: "./images/stage-seed2.svg",
    imgAlt: "화분 씨앗 이미지",
  },
  plant: {
    label: "새싹 단계",
    imgSrc: "./images/stage-plant.svg",
    imgAlt: "화분 새싹 이미지",
  },
  tree: {
    label: "나무 단계",
    imgSrc: "./images/stage-tree.svg",
    imgAlt: "화분 나무 이미지",
  },
  fruit: {
    label: "열매 단계",
    imgSrc: "./images/stage-fruit-tree.svg",
    imgAlt: "화분 열매 이미지",
  },
};
const growNumberEl = document.querySelector(".jw-grow-progress-value span");
const growLabelEl = document.querySelector(".jw-grow-progress-label");
const growFillEl = document.querySelector(".jw-grow-progress-fill");
const growImgEl = document.querySelector(".jw-grow-image img");
const growMessageEl = document.querySelector(".jw-grow-stats-message");

// #jw-status-summary 안의 전체 / 진행 중 / 완료 숫자 요소
const summaryTotalEl = document.querySelector(".jw-summary-total dd");
const summaryProgressEl = document.querySelector(".jw-summary-progress dd");
const summaryCompletedEl = document.querySelector(".jw-summary-completed dd");

let completedCount = 2;
let inProgressCount = 2;
let totalCount = 6;

function getStageByPercent(percent) {
  if (percent >= 100) return GROW_STAGES.fruit;
  if (percent >= 61) return GROW_STAGES.tree;
  if (percent >= 31) return GROW_STAGES.plant;
  if (percent > 0) return GROW_STAGES.seed;
  return GROW_STAGES.empty;
}

function renderGrowth(
  nextCompleted = completedCount,
  nextTotal = totalCount,
  nextInProgress = inProgressCount,
) {
  totalCount = Math.max(0, Number(nextTotal) || 0);
  completedCount = Math.max(
    0,
    Math.min(totalCount, Number(nextCompleted) || 0),
  );
  inProgressCount = Math.max(
    0,
    Math.min(totalCount - completedCount, Number(nextInProgress) || 0),
  );

  const percent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const remaining = totalCount - completedCount;
  const stage = getStageByPercent(percent);

  if (growNumberEl) {
    growNumberEl.textContent = String(percent);
  }

  if (growLabelEl) {
    growLabelEl.textContent = stage.label;
  }

  if (growFillEl) {
    growFillEl.style.width = `${percent}%`;
  }

  if (growImgEl) {
    growImgEl.src = stage.imgSrc;
    growImgEl.alt = stage.imgAlt;
  }

  if (growMessageEl) {
    growMessageEl.textContent =
      remaining > 0
        ? `완료 ${completedCount} / 전체 ${totalCount} · ${remaining}개 더 끝내면 열매를 맺어요!`
        : `완료 ${completedCount} / 전체 ${totalCount} · 오늘 목표를 모두 이뤘어요!`;
  }

  // 아래 #jw-status-summary (전체 / 진행 중 / 완료) 동시 반영
  if (summaryTotalEl) {
    summaryTotalEl.textContent = String(totalCount);
  }

  if (summaryProgressEl) {
    summaryProgressEl.textContent = String(inProgressCount);
  }

  if (summaryCompletedEl) {
    summaryCompletedEl.textContent = String(completedCount);
  }
}

// 완료 1건 증가 함수 (체크리스트 완료나 타이머/미션 완료 시 호출)
function completeOneGrowth() {
  if (completedCount >= totalCount) return;
  const nextInProgress =
    inProgressCount > 0 ? inProgressCount - 1 : inProgressCount;
  renderGrowth(completedCount + 1, totalCount, nextInProgress);
}

// 초기 화면: 전체 6, 진행 중 2, 완료 2 (33%)
renderGrowth(2, 6, 2);
// 재웅 끝 //
