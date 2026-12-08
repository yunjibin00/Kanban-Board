// 검색 및 필터 기능
const searchInput = document.querySelector('input[name="search"]');
const categoryFilter = document.querySelector('select[name="category"]');
const priorityFilter = document.querySelector('select[name="priority"]');
const sortFilter = document.querySelector('select[name="sort"]');
const resetbtn = document.querySelector(".reset-btn");

export function filterCards() {
  const keyword = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;
  const priority = priorityFilter.value;

  const cards = document.querySelectorAll(".task-card");

  cards.forEach(function (card) {
    const title = card.querySelector("h3").textContent.toLowerCase();
    const description = card
      .querySelector(".description")
      .textContent.toLowerCase();

    const matchKeyword = title.includes(keyword) || description.includes(keyword);
    const matchCategory = category === "" || category === card.dataset.category;
    const matchPriority = priority === "" || priority === card.dataset.priority;

    card.style.display =
      matchKeyword && matchCategory && matchPriority ? "" : "none";
  });
}

// 정렬 기능
export function sortCards() {
  document.querySelectorAll(".task-list").forEach(function (list) {
    const cards = Array.from(list.querySelectorAll(".task-card"));

    const direction = sortFilter.value === "oldest" ? 1 : -1;
    cards.sort(function (a, b) {
      return direction * (Number(a.dataset.created || 0) - Number(b.dataset.created || 0));
    });

    cards.forEach(function (card) {
      list.insertBefore(card, list.querySelector(".seed-btn"));
    });
  });
}

// 검색 및 필터 변경 감지
searchInput.addEventListener("input", filterCards);
categoryFilter.addEventListener("change", filterCards);
priorityFilter.addEventListener("change", filterCards);
sortFilter.addEventListener("change", sortCards);

// 초기화 버튼
resetbtn?.addEventListener("click", function () {
  searchInput.value = "";
  categoryFilter.value = "";
  priorityFilter.value = "";
  sortFilter.value = "latest";

  filterCards();
  sortCards();
});
