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
