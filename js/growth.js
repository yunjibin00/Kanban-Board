const GROW_STAGES = {
  empty: {
    label: "빈 화분 단계",
    imgSrc: "./images/stage-empty.svg", // 빈 화분 이미지 경로
    imgAlt: "빈 화분 이미지",
  },
  seed: {
    label: "씨앗 단계",
    imgSrc: "./images/stage-seed2..svg",
    imgAlt: "화분 씨앗 이미지",
  },
  plant: {
    label: "새싹 단계",
    imgSrc: "./images/stage-plant.svg",
    imgAlt: "화분 새싹 이미지",
  },
  tree: {
    label: "나무 단계",
    imgSrc: "./images/stage-tree.svg",
    imgAlt: "화분 나무 이미지",
  },
  fruit: {
    label: "열매 단계",
    imgSrc: "./images/stage-fruit-tree.svg",
    imgAlt: "화분 열매 이미지",
  },
};
const growNumberEl = document.querySelector(".jw-grow-progress-value span");
const growLabelEl = document.querySelector(".jw-grow-progress-label");
const growFillEl = document.querySelector(".jw-grow-progress-fill");
const growImgEl = document.querySelector(".jw-grow-image img");
const growMessageEl = document.querySelector(".jw-grow-stats-message");

function getStageByPercent(percent) {
  if (percent >= 100) return GROW_STAGES.fruit;
  if (percent >= 61) return GROW_STAGES.tree;
  if (percent >= 31) return GROW_STAGES.plant;
  if (percent > 0) return GROW_STAGES.seed;
  return GROW_STAGES.empty;
}

export function renderGrowth(totalCount, inProgressCount, completedCount) {
  const [total, progress, completed] = document.querySelectorAll(".jw-summary-value");
  total.textContent = totalCount;
  progress.textContent = inProgressCount;
  completed.textContent = completedCount;

  const percent =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const remaining = totalCount - completedCount;
  const stage = getStageByPercent(percent);

  if (growNumberEl) {
    growNumberEl.textContent = String(percent);
  }

  if (growLabelEl) {
    growLabelEl.textContent = stage.label;
  }

  if (growFillEl) {
    growFillEl.style.width = `${percent}%`;
  }

  if (growImgEl) {
    growImgEl.src = stage.imgSrc;
    growImgEl.alt = stage.imgAlt;
  }

  if (totalCount === 0) {
    growMessageEl.textContent = "첫 할 일을 등록해 보세요!";
  } else {
    growMessageEl.textContent =
      remaining > 0
        ? `완료 ${completedCount} / 전체 ${totalCount} · ${remaining}개 더 끝내면 열매를 맺어요!`
        : `완료 ${completedCount} / 전체 ${totalCount} · 오늘 목표를 모두 이뤘어요!`;
  }
}
