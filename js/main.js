import { openForm, openDetailModal, openDeleteModal, getFormValues } from "./modal.js";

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

// 모달을 연 카드만 수정하거나 삭제
const board = document.querySelector(".card-board");
const cardTemplate = board.querySelector(".task-card").cloneNode(true);
let selectedCard = null;

function readCard(card) {
  return {
    title: card.querySelector(".detail-btn").textContent,
    description: card.querySelector(".description").innerText.trim(),
    category: card.dataset.category,
    priority: card.dataset.priority,
    status: card.closest(".task-list").dataset.status,
    createdAt: card.querySelector(".date").textContent.replace("심은 날 ", ""),
    updatedAt: card.dataset.updated || card.querySelector(".updated-date")?.textContent || "-",
  };
}

function openAddModal(status) {
  selectedCard = null;
  openForm(null, status);
}

document.querySelector("#add-todo").addEventListener("click", function () {
  openAddModal("seed");
});

document.querySelectorAll(".task-list").forEach(function (list) {
  list.querySelector(".seed-btn").addEventListener("click", function () {
    openAddModal(list.dataset.status);
  });

  list.querySelectorAll(".status-select").forEach(function (select) {
    select.value = list.dataset.status;
  });
});

// 보드에서 클릭을 받으면 나중에 추가한 카드도 같이 처리할 수 있음
board.addEventListener("click", function (event) {
  const card = event.target.closest(".task-card");
  if (!card || event.target.closest(".status-select")) return;

  selectedCard = card;
  const todo = readCard(card);

  if (event.target.closest(".edit-btn")) {
    openForm(todo);
  } else if (event.target.closest(".delete-btn")) {
    openDeleteModal(todo);
  } else {
    openDetailModal(todo);
  }
});

document.querySelector("#edit-button").addEventListener("click", function () {
  document.querySelector("#detail-modal").close();
  openForm(readCard(selectedCard));
});

document.querySelector("#delete-button").addEventListener("click", function () {
  document.querySelector("#detail-modal").close();
  openDeleteModal(readCard(selectedCard));
});

function moveCard(card, status) {
  const list = board.querySelector(`[data-status="${status}"]`);
  card.querySelector(".status-select").value = status;
  if (card.parentElement !== list) list.prepend(card);
  document.querySelector(`#tab-${status}`).checked = true;
  updateCount();
  checkEmptyMessage();
}

function getToday() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${month}.${day}`;
}

function updateCardDate(card) {
  const date = getToday();
  card.dataset.updated = date;

  const updatedDate = card.querySelector(".updated-date");
  if (updatedDate) updatedDate.textContent = date;
}

board.addEventListener("change", function (event) {
  if (!event.target.matches(".status-select")) return;

  const card = event.target.closest(".task-card");
  updateCardDate(card);
  moveCard(card, event.target.value);
  sortCards();
});

document.querySelector("#todo-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const todo = getFormValues();
  if (!todo.title) return;
  saveCard(todo);
  document.querySelector("#register-modal").close();
});

function saveCard(todo) {
  const card = selectedCard || cardTemplate.cloneNode(true);

  if (selectedCard) {
    updateCardDate(card);
  } else {
    card.dataset.created = Date.now();
    card.querySelector(".date").textContent = "심은 날 " + getToday();
  }

  card.querySelector(".detail-btn").textContent = todo.title;
  card.querySelector(".description").textContent = todo.description;
  card.dataset.category = todo.category;
  card.dataset.priority = todo.priority;
  card.querySelector(".project").textContent = todo.category ? "#" + todo.categoryName : "미분류";
  const badge = card.querySelector(".task-badges span:last-child");
  badge.className = "card-priority " + todo.priority;
  badge.textContent = todo.priorityName;
  moveCard(card, todo.status);
  filterCards();
  sortCards();
}

document.querySelector("#todo-delete-confirm").addEventListener("click", function () {
  selectedCard.remove();
  selectedCard = null;
  document.querySelector("#delete-modal").close();
  updateCount();
  checkEmptyMessage();
});

function updateCount() {
  const seedCards = document.querySelectorAll(".seed .task-card");
  const sproutCards = document.querySelectorAll(".sprout .task-card");
  const treeCards = document.querySelectorAll(".tree .task-card");

  document.querySelector("#tab-seed-count").textContent = seedCards.length;
  document.querySelector("#tab-sprout-count").textContent = sproutCards.length;
  document.querySelector("#tab-tree-count").textContent = treeCards.length;
  document.querySelector("#seed-count").textContent = seedCards.length;
  document.querySelector("#sprout-count").textContent = sproutCards.length;
  document.querySelector("#tree-count").textContent = treeCards.length;
}

updateCount();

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

    const matchKeyword = title.includes(keyword) || description.includes(keyword);
    const matchCategory = category === "" || category === card.dataset.category;
    const matchPriority = priority === "" || priority === card.dataset.priority;

    card.style.display =
      matchKeyword && matchCategory && matchPriority ? "" : "none";
  });
}

// 정렬 기능
function sortCards() {
  document.querySelectorAll(".task-list").forEach(function (list) {
    const cards = Array.from(list.querySelectorAll(".task-card"));

    const direction = sortFilter.value === "oldest" ? 1 : -1;
    cards.sort(function (a, b) {
      return direction * (Number(a.dataset.created || 0) - Number(b.dataset.created || 0));
    });

    cards.forEach(function (card) {
      list.insertBefore(card, list.querySelector(".seed-btn"));
    });
  });
}

// 검색 및 필터 변경 감지
searchInput.addEventListener("input", filterCards);
categoryFilter.addEventListener("change", filterCards);
priorityFilter.addEventListener("change", filterCards);
sortFilter.addEventListener("change", sortCards);

// 초기화 버튼
resetbtn?.addEventListener("click", function () {
  searchInput.value = "";
  categoryFilter.value = "";
  priorityFilter.value = "";
  sortFilter.value = "latest";

  filterCards();
  sortCards();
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
