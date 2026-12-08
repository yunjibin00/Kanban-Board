import { NICKNAME_MAX_LENGTH, NICKNAME_PATTERN } from "./constants.js";

export function getNicknameError(value) {
  if (typeof value !== "string") return "문자열만 입력할 수 있습니다.";
  if (!value) return "닉네임을 입력하세요.";
  if (/\s/.test(value)) return "공백은 포함할 수 없습니다.";
  if ([...value].length > NICKNAME_MAX_LENGTH) {
    return `${NICKNAME_MAX_LENGTH}자 이하로 입력해주세요.`;
  }
  if (!NICKNAME_PATTERN.test(value)) return "완성된 한글과 영문만 입력해주세요.";
  return "";
}
