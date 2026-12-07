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
const resetBtn = document.querySelector(".reset-btn");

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
resetBtn.addEventListener("click", function () {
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
    z-index: 10000;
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
    z-index: 9998;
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

//소영쓰 영역 끝//
