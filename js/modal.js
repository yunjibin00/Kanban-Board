const registerModal = document.querySelector("#register-modal");
const detailModal = document.querySelector("#detail-modal");
const deleteModal = document.querySelector("#delete-modal");

const todoForm = document.querySelector("#todo-form");
const titleInput = document.querySelector("#todo-title");
const descriptionInput = document.querySelector("#todo-description");
const titleCount = document.querySelector("#title-count");
const descriptionCount = document.querySelector("#description-count");
const titleError = document.querySelector("#title-error");
const registerButton = document.querySelector("#register-button");
const categorySelect = document.querySelector("#category");
const statusSelect = document.querySelector("#status");
const priorityButtons = todoForm.querySelectorAll(".priority");

function updateForm() {
  titleCount.textContent = `${titleInput.value.length}/${titleInput.maxLength}`;
  descriptionCount.textContent = `${descriptionInput.value.length}/${descriptionInput.maxLength}`;

  const emptyTitle = titleInput.value.trim() === "";
  const onlySpaces = emptyTitle && titleInput.value.length > 0;

  registerButton.disabled = emptyTitle;
  titleError.hidden = !onlySpaces;
  titleInput.classList.toggle("invalid", onlySpaces);
}

function selectPriority(priority) {
  priorityButtons.forEach(function (button) {
    const selected = button.dataset.priority === priority;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", selected);
  });
}

priorityButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    selectPriority(button.dataset.priority);
  });
});

todoForm.addEventListener("input", updateForm);

// 수정할때도 등록 폼을 그대로 사용
export function openForm(todo, status) {
  todoForm.reset();
  document.querySelector("#form-title").textContent = todo ? "할 일 수정" : "새로운 할 일 등록";
  registerButton.textContent = todo ? "수정하기" : "등록하기";

  if (todo) {
    titleInput.value = todo.title;
    descriptionInput.value = todo.description;
    categorySelect.value = todo.category;
    statusSelect.value = todo.status;
  } else {
    statusSelect.value = status;
  }

  // 버튼에 붙인 클래스는 reset으로 초기화가 안됨
  selectPriority(todo ? todo.priority : "medium");
  updateForm();
  registerModal.showModal();
  registerModal.scrollTop = 0;
}

export function getFormValues() {
  const priority = todoForm.querySelector(".priority.active");
  return {
    title: titleInput.value.trim(),
    description: descriptionInput.value.trim(),
    category: categorySelect.value,
    status: statusSelect.value,
    categoryName: categorySelect.selectedOptions[0].textContent,
    priority: priority.dataset.priority,
    priorityName: priority.textContent,
  };
}

export function openDetailModal(todo) {
  const status = statusSelect.querySelector(`option[value="${todo.status}"]`);
  const category = categorySelect.querySelector(`option[value="${todo.category}"]`);
  const priority = todoForm.querySelector(`[data-priority="${todo.priority}"]`);
  const badge = document.querySelector("#detail-priority");
  const description = document.querySelector("#detail-description");

  document.querySelector("#detail-status").textContent = status.textContent;
  document.querySelector("#detail-category").textContent = todo.category ? "#" + category.textContent : "미분류";
  badge.className = "badge " + todo.priority;
  badge.textContent = priority.textContent;

  document.querySelector("#detail-title").textContent = todo.title;
  description.textContent = todo.description || "상세 내용이 없습니다.";
  document.querySelector("#created-date").textContent = todo.createdAt;
  document.querySelector("#updated-date").textContent = todo.updatedAt;
  detailModal.showModal();
  detailModal.scrollTop = 0;
  description.scrollTop = 0;
}

export function openDeleteModal(todo) {
  document.querySelector("#delete-target").textContent = `"${todo.title}"`;
  deleteModal.showModal();
}

// 닫기나 취소를 누른 모달만 닫아줌
document.querySelectorAll(".todo-modal .close-button, .todo-modal .cancel").forEach(function (button) {
  button.addEventListener("click", function () {
    button.closest("dialog").close();
  });
});
