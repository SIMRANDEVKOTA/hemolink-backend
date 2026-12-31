// Demo login stored in the browser, until the backend has a real login
const KEY = "hemolink-logged-in";

export function logIn(remember: boolean) {
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(KEY, "yes");
}

export function logOut() {
  localStorage.removeItem(KEY);
  sessionStorage.removeItem(KEY);
}

export function isLoggedIn() {
  return localStorage.getItem(KEY) === "yes" || sessionStorage.getItem(KEY) === "yes";
}