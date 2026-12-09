import { renderGrowth } from "./growth.js";
import { filterCards, sortCards } from "./query.js";

// 기본 카드마다 아이콘과 날짜 표시가 달라서 원본을 따로 보관
const samples = Array.from(document.querySelectorAll(".task-card"));
const lists = document.querySelectorAll(".task-list");

function readDescription(card) {
  const description = card.querySelector(".description").cloneNode(true);
  description.querySelectorAll("br").forEach((br) => br.replaceWith("\n"));
  return description.textContent.trim();
}

export function getSampleTodos() {
  return samples.map((card) => ({
    sample: card.dataset.sample,
    title: card.querySelector(".detail-btn").textContent,
    description: readDescription(card),
    category: card.dataset.category,
    priority: card.dataset.priority,
    status: card.closest(".task-list").dataset.status,
    created: 0,
    createdAt: card.querySelector(".date").textContent.replace("심은 날 ", ""),
    updatedAt: card.querySelector(".updated-date")?.textContent || "-",
  }));
}

function createCard(todo, index) {
  const sample = samples.find((card) => card.dataset.sample === todo.sample);
  const card = (sample || samples[0]).cloneNode(true);
  delete card.dataset.sample;
  card.dataset.index = index;
  card.dataset.created = todo.created;
  card.dataset.category = todo.category;
  card.dataset.priority = todo.priority;
  card.querySelector(".detail-btn").textContent = todo.title;
  if (!sample || readDescription(sample) !== todo.description) {
    card.querySelector(".description").textContent = todo.description;
  }
  card.querySelector(".status-select").value = todo.status;
  card.querySelector(".date").textContent = "심은 날 " + todo.createdAt;

  let updated = card.querySelector(".updated-date");

  if (!updated) {
    updated = document.createElement("span");
    updated.className = "updated-date";

    const dateArea = card.querySelector(".date-area");

    if (dateArea) {
      dateArea.querySelector(".date-edit-btn")?.append(updated);
    } else {
      const date = card.querySelector(".date");
      date.insertAdjacentElement("afterend", updated);
    }
  }

  updated.textContent =
    todo.updatedAt && todo.updatedAt !== "-" ? +todo.updatedAt : "";

  const category = document.querySelector(
    `#category option[value="${todo.category}"]`,
  );
  card.querySelector(".project").textContent = todo.category
    ? "#" + category.textContent
    : "미분류";
  if (!sample || sample.dataset.priority !== todo.priority) {
    const badge = card.querySelector(".task-badges span:last-child");
    badge.className = "card-priority " + todo.priority;
    badge.textContent = document.querySelector(
      `#todo-form [data-priority="${todo.priority}"]`,
    ).textContent;
  }
  return card;
}

export function renderBoard(todos) {
  lists.forEach((list) => {
    list.querySelectorAll(".task-card").forEach((card) => card.remove());
  });

  todos.forEach((todo, index) => {
    const list = document.querySelector(
      `.task-list[data-status="${todo.status}"]`,
    );
    list.insertBefore(createCard(todo, index), list.querySelector(".seed-btn"));
  });

  const counts = {};
  lists.forEach((list) => {
    const status = list.dataset.status;
    counts[status] = list.querySelectorAll(".task-card").length;
    document.querySelector(`#tab-${status}-count`).textContent = counts[status];
    document.querySelector(`#${status}-count`).textContent = counts[status];
  });
  renderGrowth(todos.length, counts.sprout, counts.tree);
  checkEmptyMessage();
  filterCards();
  sortCards();
}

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
