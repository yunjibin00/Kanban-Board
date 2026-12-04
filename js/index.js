const nicknameForm = document.querySelector(".nickname_form");
const nicknameInput = document.querySelector("#nickname-input");
const submitButton = document.querySelector(".submit_button");
const errorMessage = document.querySelector(".error_message");
const nicknameCount = document.querySelector("#nickname-count");
const LOCAL_STORAGE_KEY = "JARANA_v1:localstorage_nickname_key";
const SESSION_STORAGE_KEY = "JARANA_v1:sessionstorage_nickname_key";
let errorTimerId = null;

// ------------------------------

// 로컬 저장소 값 가져오기
function getStorageValue() {
  try {
    // 키가 유효한지
    if (
      typeof LOCAL_STORAGE_KEY !== "string" ||
      LOCAL_STORAGE_KEY.trim() === ""
    ) {
      const error = new Error("키가 유효하지 않습니다.");
      error.code = "HANDLED_ERROR";
      throw error;
    }

    // 저장소의 값을 가져오기
    const storageValue = localStorage.getItem(LOCAL_STORAGE_KEY);

    // 저장소에 키가 없을때
    if (storageValue === null) {
      const error = new Error("저장소에 저장된 키가 없습니다.");
      error.code = "HANDLED_ERROR";
      throw error;
    }

    // 저장소에서 닉네임 배열 가져오기
    const nicknameArray = JSON.parse(storageValue);

    // 저장된 값이 배열이 아닐 때
    if (!Array.isArray(nicknameArray)) {
      const error = new Error("저장소에 저장된 값이 배열이 아닙니다.");
      error.code = "HANDLED_ERROR";
      throw error;
    }

    // 빈 배열일 경우
    if (nicknameArray.length === 0) {
      const error = new Error("저장소에 저장된 값이 없습니다.");
      error.code = "HANDLED_ERROR";
      throw error;
    }

    // 배열 요소들 중 올바른 값만 거르기
    const cleanedArray = nicknameArray.filter(
      (item) =>
        typeof item === "string" &&
        item.length > 0 &&
        !/\s/.test(item) &&
        [...item].length <= 5 &&
        /^[가-힣a-zA-Z]+$/.test(item),
    );

    if (cleanedArray.length !== nicknameArray.length) {
      const error = new Error("저장된 값 중에 유효하지 않은 값이 있습니다.");
      error.code = "HANDLED_ERROR";
      error.reason = "INVALID_ITEM";
      error.data = cleanedArray;
      throw error;
    }

    return cleanedArray;
  } catch (getError) {
    // 제어된 오류
    if (getError?.code === "HANDLED_ERROR") {
      // 일부 값만 유효하지 않을때
      if (getError?.reason === "INVALID_ITEM") {
        try {
          localStorage.setItem(
            LOCAL_STORAGE_KEY,
            JSON.stringify(getError.data),
          );
        } catch (overwriteError) {
          console.warn(
            "정제 배열을 저장소에 덮어쓰지 못했습니다.",
            overwriteError,
          );
        }
        console.warn(getError.message);
        console.info("일부 값만 복구했습니다.");
        return getError.data;
      }

      console.warn(getError.message);
      console.info("빈 배열을 반환합니다.");
      return [];
    }

    // 예상치 못한 오류
    console.error("저장소 값을 가져오는 중 예상치 못한 오류 발생", {
      name: getError?.name ?? "UnknownError",
      message: getError?.message ?? String(getError),
      stack: getError?.stack,
    });
    console.info("빈 배열을 반환합니다.");
    return [];
  }
}

// 로컬 저장소에 값 저장하기
function setStorageValue(value) {
  try {
    // 입력값이 문자열이 아닐때
    if (typeof value !== "string") {
      const error = new Error("문자열만 입력할 수 있습니다.");
      error.code = "HANDLED_ERROR";
      throw error;
    }

    // 입력값이 없을 때
    if (value.length === 0) {
      const error = new Error("닉네임을 입력하세요.");
      error.code = "HANDLED_ERROR";
      throw error;
    }

    // 입력값에 공백이 포함됐을때
    if (/\s/.test(value)) {
      const error = new Error("공백은 포함할 수 없습니다.");
      error.code = "HANDLED_ERROR";
      throw error;
    }

    // 닉네임의 길이가 5자 초과일때
    if ([...value].length > 5) {
      const error = new Error("5자 이하로 입력해주세요.");
      error.code = "HANDLED_ERROR";
      throw error;
    }

    // 한글이나 영문이 아닐때
    if (!/^[가-힣a-zA-Z]+$/.test(value)) {
      const error = new Error("완성된 한글과 영문만 입력해주세요.");
      error.code = "HANDLED_ERROR";
      throw error;
    }

    // 닉네임 배열 가져오기
    const nicknameArray = getStorageValue();

    // 중복 검사
    if (nicknameArray.includes(value)) {
      const error = new Error("이미 사용중인 닉네임입니다.");
      error.code = "HANDLED_ERROR";
      throw error;
    }

    // 닉네임 배열에 입력값을 추가
    nicknameArray.push(value);

    // 저장소에 저장
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nicknameArray));

    return true;
  } catch (setError) {
    // 제어된 오류
    if (setError?.code === "HANDLED_ERROR") {
      console.warn(setError);
      return setError;
    }

    // 예상치 못한 오류
    console.error("입력값 저장 중 예상치 못한 오류 발생", {
      name: setError?.name ?? "UnknownError",
      message: setError?.message ?? String(setError),
      stack: setError?.stack,
    });

    return setError;
  }
}

// 입력 수 제한 업데이트
function updateInputLimit(value) {
  nicknameCount.textContent = `${[...value].length}/${nicknameInput.maxLength}자`;
}

// ------------------------------

// 닉네임 제출 시
nicknameForm.addEventListener("submit", function (event) {
  event.preventDefault();

  // 입력값
  const inputValue = nicknameInput.value;

  // 입력값을 저장
  const setResult = setStorageValue(inputValue);

  // 저장 실패
  if (setResult instanceof Error) {
    // 혹시 모를 타이머를 제거
    clearTimeout(errorTimerId);

    // 오류가 났다는걸 시각적으로 보여주기
    errorMessage.textContent = setResult.message;
    errorMessage.classList.add("visible");
    nicknameInput.classList.add("error");

    // 2초 후 원상태로 복귀
    errorTimerId = window.setTimeout(function () {
      errorMessage.classList.remove("visible");
      nicknameInput.classList.remove("error");
    }, 2000);

    // 후처리
    nicknameInput.focus();
    nicknameInput.dispatchEvent(new Event("input"));
  }
  // 저장 성공
  else if (setResult) {
    // 오류를 보여주는 2초 안에 제출에 성공 했을때의 방어 코드
    clearTimeout(errorTimerId);
    errorMessage.classList.remove("visible");
    nicknameInput.classList.remove("error");

    try {
      // 세션 저장소에 현재 닉네임을 저장
      sessionStorage.setItem(SESSION_STORAGE_KEY, inputValue);
    } catch (CurNickError) {
      // 닉네임 저장 실패 시
      console.error("세션 저장소에 값을 저장하지 못했습니다.", {
        name: CurNickError?.name ?? "UnknownError",
        message: CurNickError?.message ?? String(CurNickError),
        stack: CurNickError?.stack,
      });

      let message = "닉네임 전달 실패. 다시 시도하세요.";

      // 로컬 저장소 롤백
      try {
        // 로컬 저장소 배열 가져오기
        const nicknameArray = getStorageValue();

        // 로컬 저장소에 마지막으로 추가한 값을 제거해 롤백
        if (nicknameArray.length > 0) {
          nicknameArray.pop();

          // 처음 입력한 값이 세션 저장소 저장에 실패했을때
          if (nicknameArray.length === 0)
            localStorage.removeItem(LOCAL_STORAGE_KEY);
          // 남은 값이 있다면 덮어쓰기
          else
            localStorage.setItem(
              LOCAL_STORAGE_KEY,
              JSON.stringify(nicknameArray),
            );
        }
      } catch (rollbackError) {
        // 롤백 실패 시
        console.error("로컬 저장소 롤백에 실패했습니다.", {
          name: rollbackError?.name ?? "UnknownError",
          message: rollbackError?.message ?? String(rollbackError),
          stack: rollbackError?.stack,
        });

        // 오류 메시지 변경
        message = "닉네임 전달 실패 및 롤백 실패. 브라우저 확인 요망.";
      }

      // 오류가 났다는걸 시각적으로 보여주기
      errorMessage.textContent = message;
      errorMessage.classList.add("visible");
      nicknameInput.classList.add("error");

      // 2초 후 원상태로 복귀
      errorTimerId = window.setTimeout(function () {
        errorMessage.classList.remove("visible");
        nicknameInput.classList.remove("error");
      }, 2000);

      return;
    }

    // 모두 성공 시 다음 페이지로 이동
    nicknameInput.value = "";
    nicknameInput.dispatchEvent(new Event("input"));
    nicknameForm.submit();
  }
});

// ------------------------------

// 입력창에 입력 시
nicknameInput.addEventListener("input", function () {
  submitButton.disabled = nicknameInput.value.length === 0 ? true : false;
  updateInputLimit(nicknameInput.value);
});

// ------------------------------

nicknameInput.dispatchEvent(new Event("input"));
