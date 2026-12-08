import { COLOR_KEY, DEFAULT_COLOR, NICKNAME_LIST_KEY, NICKNAME_MAX_LENGTH, PROFILE_COLORS } from "./constants.js";
import { getNicknameError } from "./nickname.js";
import { getNickname, changeNickname } from "./storage.js";

let userColor = localStorage.getItem(COLOR_KEY) || DEFAULT_COLOR;

let userName = getNickname();

const profileAvatar = document.querySelector("#profileAvatar");
const profileName = document.querySelector("#profileName");

const greetingName = document.querySelector("#greetingName");

function renderProfile() {
  profileName.textContent = userName;
  greetingName.textContent = userName + "님";
  profileAvatar.textContent = userName[0];
  profileAvatar.style.backgroundColor = PROFILE_COLORS[userColor];
}

renderProfile();

const profileBtn = document.querySelector("#profileBtn");
const profileModal = document.querySelector("#profileModal");
const modalAvatar = document.querySelector("#modalAvatar");
const modalName = document.querySelector("#modalName");
const modalNicknameInput = document.querySelector("#modalNicknameInput");
const modalNicknameCount = document.querySelector("#modalNicknameCount");
const colorInputs = document.querySelectorAll('input[name="profileColor"]');

modalNicknameInput.maxLength = NICKNAME_MAX_LENGTH;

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

const profileSaveBtn = document.querySelector("#profileSaveBtn");

profileSaveBtn.addEventListener("click", () => {
  const newName = modalNicknameInput.value;
  const error = getNicknameError(newName);
  if (error) {
    alert(error);
    modalNicknameInput.focus();
    return;
  }

  if (!changeNickname(newName)) return;
  userName = newName;

  const nicknameList =
    JSON.parse(localStorage.getItem(NICKNAME_LIST_KEY)) || [];
  if (!nicknameList.includes(userName)) {
    nicknameList.push(userName);
    localStorage.setItem(NICKNAME_LIST_KEY, JSON.stringify(nicknameList));
  }

  const checkedColor = document.querySelector(
    'input[name="profileColor"]:checked',
  );
  userColor = checkedColor.value;
  localStorage.setItem(COLOR_KEY, userColor);
  renderProfile();
  closeModal();
});
