import { createContext } from "react";

export const CmsContext = createContext(null);
export const iconTypes = new WeakSet();
export const editorNodes = new WeakMap();
export function slotOf(props) {
  return props.cmsKey + (props.cmsItem == null ? "" : "@" + props.cmsItem);
}
export function recordKey(scope, language, slot) {
  return JSON.stringify([scope, language, slot]);
}
export async function post(path, body) {
  const token = document.cookie.split("; ").find(item => item.startsWith("csrftoken="))?.slice(10);
  const headers = { "X-CSRFToken": token || "" };
  if (!(body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(body);
  }
  const response = await fetch("/backend/editor/" + path + "/", { method: "POST", headers, body });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || "Saqlanmadi. Kirish huquqi va ulanishni tekshiring.");
  }
  return response.json();
}
