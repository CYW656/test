import type { LoginUser } from "../types/auth";

const USER_KEY = "finance_login_user";

export function getLoginUser(): LoginUser | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as LoginUser;
  } catch {
    return null;
  }
}

export function setLoginUser(user: LoginUser) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearLoginUser() {
  localStorage.removeItem(USER_KEY);
}

export function isLoggedIn() {
  return !!getLoginUser();
}
