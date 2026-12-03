const nicknameForm = document.querySelector(".nickname_form");
const nicknameInput = document.querySelector("#nickname-input");
const submitButton = document.querySelector(".submit_button");
const nicknameCount = document.querySelector("#nickname-count");
const STORAGE_KEY = "JARANA_v1:nickname_key";

// ------------------------------

// 입력값 유효성 검사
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

// 닉네임 중복 검사
function duplicationValue(value) {
  const nickname = localStorage.getItem(STORAGE_KEY);
  if (value !== nickname || nickname === null) return false;
  return true;
}

// 입력 수 제한 업데이트
function updateInputLimit() {
  nicknameCount.textContent = `${nicknameInput.value.length}/${nicknameInput.maxLength}자`;
}

// ------------------------------

nicknameForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // 입력값
  const inputValue = nicknameInput.value;

  // 입력값 검사
  const validResult = validValue(inputValue);

  // 입력값이 유효하지 않으면
  if (validResult instanceof Error) {
    window.alert(validResult.message);
    nicknameInput.value = "";
    updateInputLimit();
    nicknameInput.focus();
    submitButton.disabled = nicknameInput.value.length === 0;
    return;
  }

  // 중복 검사
  const duplicationResult = duplicationValue(inputValue);

  // 중복이 아니라면
  if (!duplicationResult) {
    localStorage.setItem(STORAGE_KEY, inputValue);
  }

  // 모든 작업 완료 후 submit 발생
  nicknameForm.submit();
});

// ------------------------------

nicknameInput.addEventListener("input", function () {
  updateInputLimit();
  submitButton.disabled = nicknameInput.value.length === 0;
});
