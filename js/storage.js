import { CURRENT_NICKNAME_KEY, DEFAULT_NICKNAME, TODO_PREFIX } from "./constants.js";

let lastSaved = null;

export function getNickname() {
  return sessionStorage.getItem(CURRENT_NICKNAME_KEY) || DEFAULT_NICKNAME;
}

function isTodo(todo) {
  return todo && typeof todo.title === "string" &&
    typeof todo.description === "string" &&
    typeof todo.createdAt === "string" &&
    typeof todo.updatedAt === "string" &&
    Number.isFinite(todo.created) &&
    ["seed", "sprout", "tree"].includes(todo.status) &&
    ["high", "medium", "low"].includes(todo.priority) &&
    ["", "project", "design", "development"].includes(todo.category);
}

export function loadTodos() {
  try {
    const saved = localStorage.getItem(TODO_PREFIX + getNickname());
    if (saved === null) return null;

    const todos = JSON.parse(saved);
    if (!Array.isArray(todos) || !todos.every(isTodo)) {
      throw new Error("할 일 형식이 맞지 않습니다");
    }
    lastSaved = saved;
    return todos;
  } catch (error) {
    console.error(error);
    alert("할 일을 불러오지 못했어요. 기존 데이터를 보호하기 위해 저장을 중단했어요.");
    return [];
  }
}

export function saveTodos(todos) {
  try {
    const key = TODO_PREFIX + getNickname();
    // 다른 탭에서 수정한 내용을 덮어쓰지 않도록 확인
    if (localStorage.getItem(key) !== lastSaved) {
      alert("저장된 할 일이 달라졌어요. 새로고침 후 다시 시도해 주세요.");
      return false;
    }
    const saved = JSON.stringify(todos);
    localStorage.setItem(key, saved);
    lastSaved = saved;
    return true;
  } catch (error) {
    console.error(error);
    alert("할 일을 저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.");
    return false;
  }
}

export function changeNickname(newName) {
  const oldName = getNickname();
  if (oldName === newName) return true;

  try {
    const oldKey = TODO_PREFIX + oldName;
    const newKey = TODO_PREFIX + newName;
    if (localStorage.getItem(newKey) !== null) {
      alert("이미 할 일이 저장된 닉네임이에요. 다른 이름을 입력해 주세요.");
      return false;
    }
    if (localStorage.getItem(oldKey) !== lastSaved) {
      alert("할 일을 다시 불러온 뒤 닉네임을 변경해 주세요.");
      return false;
    }
    if (lastSaved !== null) localStorage.setItem(newKey, lastSaved);
    sessionStorage.setItem(CURRENT_NICKNAME_KEY, newName);
    if (lastSaved !== null) localStorage.removeItem(oldKey);
    return true;
  } catch (error) {
    console.error(error);
    alert("닉네임을 변경하지 못했어요. 브라우저 저장 공간을 확인해 주세요.");
    return false;
  }
}
