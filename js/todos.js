import {
  openForm,
  openDetailModal,
  openDeleteModal,
  getFormValues,
} from "./modal.js";
import { loadTodos, saveTodos } from "./storage.js";
import { renderBoard } from "./render.js";

const board = document.querySelector(".card-board");
let todos = loadTodos() ?? [];
let selectedIndex = null;

renderBoard(todos);

function openAddModal(status) {
  selectedIndex = null;
  openForm(null, status);
}

document.querySelector("#add-todo").addEventListener("click", function () {
  openAddModal("seed");
});

document.querySelectorAll(".task-list").forEach(function (list) {
  list.querySelector(".seed-btn").addEventListener("click", function () {
    openAddModal(list.dataset.status);
  });
});

// 보드에서 클릭을 받으면 나중에 추가한 카드도 같이 처리할 수 있음
board.addEventListener("click", function (event) {
  const card = event.target.closest(".task-card");
  if (!card || event.target.closest(".status-select")) return;

  selectedIndex = Number(card.dataset.index);
  const todo = todos[selectedIndex];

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
  openForm(todos[selectedIndex]);
});

document.querySelector("#delete-button").addEventListener("click", function () {
  document.querySelector("#detail-modal").close();
  openDeleteModal(todos[selectedIndex]);
});

function getToday() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${month}.${day}`;
}

// 저장에 성공했을 때만 화면을 변경
function applyChanges(nextTodos, status) {
  if (!saveTodos(nextTodos)) return false;
  todos = nextTodos;
  renderBoard(todos);
  if (status) document.querySelector(`#tab-${status}`).checked = true;
  return true;
}

board.addEventListener("change", function (event) {
  if (!event.target.matches(".status-select")) return;

  const index = Number(event.target.closest(".task-card").dataset.index);
  const status = event.target.value;
  const nextTodos = [...todos];
  nextTodos[index] = { ...todos[index], status, updatedAt: getToday() };
  if (!applyChanges(nextTodos, status))
    event.target.value = todos[index].status;
});

document
  .querySelector("#todo-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    const todo = getFormValues();
    if (!todo.title) return;

    const nextTodos = [...todos];
    if (selectedIndex === null) {
      nextTodos.unshift({
        ...todo,
        created: Date.now(),
        createdAt: getToday(),
        updatedAt: "-",
      });
    } else {
      nextTodos[selectedIndex] = {
        ...todos[selectedIndex],
        ...todo,
        updatedAt: getToday(),
      };
    }

    if (applyChanges(nextTodos, todo.status))
      document.querySelector("#register-modal").close();
  });

document
  .querySelector("#todo-delete-confirm")
  .addEventListener("click", function () {
    const nextTodos = todos.filter((todo, index) => index !== selectedIndex);
    if (applyChanges(nextTodos))
      document.querySelector("#delete-modal").close();
  });
