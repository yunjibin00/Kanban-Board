// ------------------------------
// 1. HTML 요소 가져오기
// ------------------------------

const todoForm = document.querySelector("#todo-form");
const titleInput = document.querySelector("#todo-title");
const descriptionInput = document.querySelector("#todo-description");

const titleCount = document.querySelector("#title-count");
const descriptionCount = document.querySelector("#description-count");

const titleError = document.querySelector("#title-error");
const registerButton = document.querySelector("#register-button");

const priorityButtons = document.querySelectorAll(".priority");

const createdDate = document.querySelector("#created-date");
const updatedDate = document.querySelector("#updated-date");

// ------------------------------
// 2. 제목 입력값 유효성 검사
// ------------------------------

function validValue(value) {
  try {
    // 입력값이 문자열이 아닐 때
    if (typeof value !== "string") {
      throw new Error("문자열만 입력할 수 있습니다.");
    }

    // 제목을 입력하지 않았을 때
    if (value.trim().length === 0) {
      throw new Error("제목을 입력해 주세요.");
    }

    // 제목이 50자를 초과했을 때
    if (value.length > 50) {
      throw new Error("50자 이하로 입력해 주세요.");
    }

    return value;
  } catch (error) {
    return error;
  }
}

// ------------------------------
// 3. 제목 글자 수 업데이트
// ------------------------------

function updateInputLimit() {
  titleCount.textContent = `${titleInput.value.length}/${titleInput.maxLength}`;
}

// ------------------------------
// 4. 상세 내용 글자 수 업데이트
// ------------------------------

function updateDescriptionLimit() {
  descriptionCount.textContent = `${descriptionInput.value.length}/${descriptionInput.maxLength}`;
}

// ------------------------------
// 5. 제목 입력값 검사 및 버튼 활성화
// ------------------------------

function updateTitleState() {
  const validResult = validValue(titleInput.value);

  titleError.hidden = true;
  titleInput.classList.remove("invalid");

  registerButton.disabled = validResult instanceof Error;
}
// ------------------------------
// 6. 제목 입력 이벤트
// ------------------------------

titleInput.addEventListener("input", function () {
  updateInputLimit();
  updateTitleState();
});

// ------------------------------
// 7. 상세 내용 입력 이벤트
// ------------------------------

descriptionInput.addEventListener("input", function () {
  updateDescriptionLimit();
});

// ------------------------------
// 8. 우선순위 버튼 선택 기능
// ------------------------------

priorityButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    // 모든 버튼의 선택 상태 제거
    priorityButtons.forEach(function (item) {
      item.classList.remove("active");
    });

    // 클릭한 버튼에 테두리 표시
    button.classList.add("active");
  });
});

// ------------------------------
// 9. 등록일과 수정일 변경 기능
// ------------------------------

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${year}.${month}.${day} ${hours}:${minutes}`;
}

// 등록일과 수정일 최초 기록
function updateCreatedDate() {
  const now = new Date();

  createdDate.textContent = formatDate(now);
  createdDate.dateTime = now.toISOString();

  updatedDate.textContent = formatDate(now);
  updatedDate.dateTime = now.toISOString();
}

// 수정일 변경
function updateModifiedDate() {
  const now = new Date();

  updatedDate.textContent = formatDate(now);
  updatedDate.dateTime = now.toISOString();
}

// ------------------------------
// 10. 등록 버튼 유효성 검사
// ------------------------------

let errorTimer;

todoForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const validResult = validValue(titleInput.value);

  // 제목 입력값이 유효하지 않을 때
  if (validResult instanceof Error) {
    titleError.textContent = validResult.message;
    titleError.hidden = false;

    titleInput.classList.add("invalid");
    registerButton.disabled = true;

    clearTimeout(errorTimer);

    // 3초 후 빨간색 테두리와 오류 메시지 제거
    errorTimer = setTimeout(function () {
      titleError.hidden = true;
      titleInput.classList.remove("invalid");
    }, 3000);

    return;
  }

  console.log("제목:", titleInput.value);
  console.log("상세 내용:", descriptionInput.value);

  // 등록일과 수정일 자동 기록
  updateCreatedDate();
});

// ------------------------------
// 11. 초기 화면 설정
// ------------------------------

updateInputLimit();
updateDescriptionLimit();
updateTitleState();

// ------------------------------
// 12. 카테고리 선택 기능
// ------------------------------

function connectSelect(selectId, triggerId, menuId, valueId, inputId) {
  const select = document.querySelector(selectId);
  const trigger = document.querySelector(triggerId);
  const menu = document.querySelector(menuId);
  const value = document.querySelector(valueId);
  const input = document.querySelector(inputId);

  const options = menu.querySelectorAll(".custom-option");

  // 목록 열기 및 닫기
  function updateMenu(isOpen) {
    menu.hidden = !isOpen;

    select.classList.toggle("open", isOpen);

    trigger.setAttribute("aria-expanded", String(isOpen));
  }

  // 선택창 클릭
  trigger.addEventListener("click", function () {
    updateMenu(menu.hidden);
  });

  // 목록 항목 선택
  options.forEach(function (option) {
    option.addEventListener("click", function () {
      value.textContent = option.textContent.trim();

      input.value = option.dataset.value;

      updateMenu(false);
    });
  });

  // 바깥쪽을 클릭하면 닫기
  document.addEventListener("click", function (event) {
    if (!select.contains(event.target)) {
      updateMenu(false);
    }
  });
}

// 카테고리 연결
connectSelect(
  "#category-select",
  "#category-trigger",
  "#category-options",
  "#category-value",
  "#category",
);

// 진행 상태 연결
connectSelect(
  "#status-select",
  "#status-trigger",
  "#status-options",
  "#status-value",
  "#status",
);

// ------------------------------
// 14. 수정일 변경 테스트
// ------------------------------

const editButton = document.querySelector("#edit-button");

editButton.addEventListener("click", function () {
  updateModifiedDate();
});
