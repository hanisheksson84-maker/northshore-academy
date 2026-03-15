const KEY = "hani_academy_user";

export function setUser(user) {
  localStorage.setItem(KEY, JSON.stringify(user));
}

export function getUser() {
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : null;
}

export function logout() {
  localStorage.removeItem(KEY);
}

export function requireAuth() {
  const user = getUser();
  if (!user) {
    location.hash = "#/login";
    return null;
  }
  return user;
}
