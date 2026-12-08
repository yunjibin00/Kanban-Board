// 저장소 키
export const NICKNAME_LIST_KEY = "JARANA_v1:localstorage_nickname_key";
export const CURRENT_NICKNAME_KEY = "JARANA_v1:sessionstorage_nickname_key";
export const TODO_PREFIX = "JARANA_v1:todos:";
export const THEME_KEY = "JARANA_v1:theme";
export const COLOR_KEY = "JARANA_v1:profile_color";

// 닉네임과 프로필
export const DEFAULT_NICKNAME = "새싹";
export const NICKNAME_MAX_LENGTH = 5;
export const NICKNAME_PATTERN = /^[가-힣a-zA-Z]+$/;
export const DEFAULT_COLOR = "lime";
export const PROFILE_COLORS = {
  lime: "#d4f36b",
  mint: "#bfe8d3",
  sky: "#cbe2f5",
  peach: "#fdd8c6",
  lavender: "#dcd3f2",
};

// 집중 시간
export const INITIAL_SECONDS = 25 * 60;

// 물 주기 문구
export const WATER_MESSAGES = [
  "작은 물방울이 모여<br />큰 나무를 키워요.<br />오늘 한 개면 충분해요.",
  "위대한 일은<br />작은 일들이 모여<br />이루어진다.", // 승호 //
  "모든 것에는<br />때가 있다.<br />Omnia Tempus Habent.", // 지빈 //
  "물 좀<br />주세요<br />-새싹-", // 혜란 튜터님 //
  "어제보다 나은<br />오늘을 만드는 것,<br />그것이 진정한 성장이다.", // 재웅 //
  "천 리 길도<br />한 걸음부터.",
  "할 일 미루기 장인님,<br />오늘은 은퇴하는 날이에요!",
  "시작이 반이다.<br />나머지 반도 할 수 있어요.",
  "체크박스가<br />클릭받고 싶어서 울고 있어요.",
  "티끌 모아<br />태산.",
  "물 한 번 줄 때마다<br />레벨업! 띠링~",
  "오늘 걷지 않으면<br />내일은 뛰어야 한다.",
  "뿌리가 깊은 나무는<br />바람에 흔들리지 않는다.",
  "목말라요...<br />할 일 하나만 끝내주세요.",
  "사.쉽.안.죽<br />사람은 쉽게<br/>안 죽는다",
  "소방차 재웅님<br/>소방차는 빨간불에도<br/>멈추지 않아.",
  "흥얼흥얼 소영님<br/>가수 뺨치는 끼",
  "수정 커밋메세지는<br />crystal..", // 지빈 //
];

// 성장 단계
export const GROW_STAGES = {
  empty: {
    label: "빈 화분 단계",
    imgSrc: "./images/jw-empty.svg", // 빈 화분 이미지 경로
    imgAlt: "빈 화분 이미지",
  },
  seed: {
    label: "씨앗 단계",
    imgSrc: "./images/jw-seed.svg",
    imgAlt: "화분 씨앗 이미지",
  },
  plant: {
    label: "새싹 단계",
    imgSrc: "./images/jw-plant.svg",
    imgAlt: "화분 새싹 이미지",
  },
  tree: {
    label: "나무 단계",
    imgSrc: "./images/jw-tree.svg",
    imgAlt: "화분 나무 이미지",
  },
  fruit: {
    label: "열매 단계",
    imgSrc: "./images/jw-fruit-tree.svg",
    imgAlt: "화분 열매 이미지",
  },
};
