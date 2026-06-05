// ===== app.js =====
// Shared utilities used across all pages

const Store = {
  set(key, val)    { sessionStorage.setItem(key, JSON.stringify(val)); },
  get(key)         { try { return JSON.parse(sessionStorage.getItem(key)); } catch { return null; } },
  clear()          { sessionStorage.clear(); },
};

// Persistent user accounts stored in localStorage
const Users = {
  getAll()         { try { return JSON.parse(localStorage.getItem("oq_users")) || {}; } catch { return {}; } },
  save(users)      { localStorage.setItem("oq_users", JSON.stringify(users)); },
  register(name, email, password, studentId) {
    const users = this.getAll();
    if (users[email]) return { ok: false, msg: "An account with this email already exists." };
    users[email] = { name, email, password, studentId, createdAt: Date.now() };
    this.save(users);
    return { ok: true };
  },
  login(email, password) {
    const users = this.getAll();
    const user  = users[email];
    if (!user)              return { ok: false, msg: "No account found with this email." };
    if (user.password !== password) return { ok: false, msg: "Incorrect password." };
    return { ok: true, user };
  },
};

function showToast(msg, type = "") {
  const t = document.createElement("div");
  t.className = "toast" + (type ? " " + type : "");
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3100);
}

function setActiveNav() {
  const page = location.pathname.split("/").pop() || "login.html";
  document.querySelectorAll("header nav a").forEach(a => {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });
}

function renderUserNav() {
  const student = Store.get("student");
  const navEl   = document.getElementById("userNav");
  if (!navEl) return;
  if (student) {
    navEl.innerHTML = `
      <span style="color:rgba(255,255,255,0.75);font-size:0.88rem;">👤 ${student.name}</span>
      <a href="#" id="logoutBtn">Logout</a>`;
    document.getElementById("logoutBtn").addEventListener("click", e => {
      e.preventDefault();
      Store.clear();
      window.location.href = "login.html";
    });
  } else {
    navEl.innerHTML = `<a href="login.html">Login</a><a href="signup.html">Sign Up</a>`;
  }
}

document.addEventListener("DOMContentLoaded", () => { setActiveNav(); renderUserNav(); });
