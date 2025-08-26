export function getToken() {
  return localStorage.getItem("access") || sessionStorage.getItem("access");
}

export function getRefreshToken() {
  return localStorage.getItem("refresh") || sessionStorage.getItem("refresh");
}

export function getUsername() {
  return localStorage.getItem("username") || sessionStorage.getItem("username");
}