const API_BASE =  "http://127.0.0.1:8000";

function getToken() {
  return localStorage.getItem("access_token") || "";
}

function setTokens(token) {
  localStorage.setItem("access_token", token.access_token || "");
  localStorage.setItem("refresh_token", token.refresh_token || "");
  localStorage.setItem("token_type", token.token_type || "bearer");
}

function clearTokens() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("token_type");
}

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, options);
  const contentType = res.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const data = isJson ? await res.json() : await res.text();

  if (!res.ok) {
    const message =
      typeof data === "string"
        ? data
        : data?.detail?.[0]?.msg || data?.detail || "Request failed";
    const error = new Error(message);
    error.status = res.status;
    error.data = data;
    throw error;
  }

  return data;
}

export async function registerUser(payload) {
  return request("/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function loginUser({ username, password }) {
  const body = new URLSearchParams();
  body.set("username", username);
  body.set("password", password);

  const data = await request("/login", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  setTokens(data);
  return data;
}

export function logoutUser() {
  clearTokens();
}

export async function getMe() {
  return request("/me", {
    method: "GET",
    headers: { Authorization: `Bearer ${getToken()}` },
  });
}

export async function getPosts() {
  return request("/posts", { method: "GET" });
}

export async function createPost(payload) {
  return request("/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(payload),
  });
}

export async function updatePost(id, payload) {
  return request(`/posts/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(payload),
  });
}

export async function deletePost(id) {
  return request(`/posts/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${getToken()}` },
  });
}

export async function getPostById(id) {
  return request(`/posts/${id}`, { method: "GET" });
}

export { API_BASE, getToken };
