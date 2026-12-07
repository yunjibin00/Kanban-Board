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

const createdInput = document.querySelector("#created-input");
const updatedInput = document.querySelector("#updated-input");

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

  if (validResult instanceof Error) {
    titleError.textContent = validResult.message;
    titleError.hidden = false;

    titleInput.classList.add("invalid");
    registerButton.disabled = true;

    return;
  }

  titleError.hidden = true;
  titleInput.classList.remove("invalid");

  registerButton.disabled = false;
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

function connectDate(dateInput, dateText) {
  if (!dateInput || !dateText) {
    return;
  }

  // 클릭했을 때 달력 열기
  dateInput.addEventListener("click", function () {
    if (typeof dateInput.showPicker === "function") {
      dateInput.showPicker();
    }
  });

  // 날짜와 시간이 변경되었을 때
  dateInput.addEventListener("change", function () {
    if (dateInput.value.length === 0) {
      return;
    }

    dateText.textContent = dateInput.value
      .replaceAll("-", ".")
      .replace("T", " ");

    dateText.dateTime = dateInput.value;
  });
}

// 등록일 변경
connectDate(createdInput, createdDate);

// 수정일 변경
connectDate(updatedInput, updatedDate);

// ------------------------------
// 10. 등록 버튼 유효성 검사
// ------------------------------

todoForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const validResult = validValue(titleInput.value);

  if (validResult instanceof Error) {
    window.alert(validResult.message);
    titleInput.focus();

    return;
  }

  console.log("제목:", titleInput.value);
  console.log("상세 내용:", descriptionInput.value);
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
