const API_BASE = "http://localhost:3000/api"; // Đổi port theo Backend của TV2

async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (res.status === 401 && !endpoint.includes("auth/")) {
    localStorage.removeItem("token");
    window.location.href = "index.html";
    return;
  }
  if (!res.ok) throw new Error(data.message || "Có lỗi xảy ra!");
  return data;
}

function formatVND(amount) {
  return Number(amount || 0).toLocaleString("vi-VN") + " ₫";
}

// Escape dữ liệu động trước khi chèn vào HTML.
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"\']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "\'": "&#39;",
  })[char]);
}
