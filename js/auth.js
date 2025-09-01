// Cek di halaman mana script ini dijalankan
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");

  if (loginForm) {
    // Jika pengguna sudah login, arahkan ke index.html
    if (sessionStorage.getItem("loggedInUser")) {
      window.location.href = "index.html";
    }
    loginForm.addEventListener("submit", handleLogin);
  }

  if (signupForm) {
    signupForm.addEventListener("submit", handleSignup);
  }
});

function showNotification(message, type) {
  const notification = document.getElementById("notification");
  notification.className = `alert alert-${type}`;
  notification.innerHTML = message;
  notification.classList.remove("d-none");
}

function handleLogin(event) {
  event.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  // Ambil data pengguna dari localStorage
  const users = JSON.parse(localStorage.getItem("users")) || [];

  // Cari pengguna
  const user = users.find((u) => u.username === username);

  if (user && user.password === password) {
    // Perbandingan password sederhana (tidak aman untuk produksi)
    showNotification("Login berhasil! Mengalihkan...", "success");
    // Simpan status login di sessionStorage (hilang saat browser ditutup)
    sessionStorage.setItem(
      "loggedInUser",
      JSON.stringify({ username: user.username })
    );
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
  } else {
    showNotification("Username atau password salah.", "danger");
  }
}

function handleSignup(event) {
  event.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirm_password").value;

  if (password !== confirmPassword) {
    showNotification("Konfirmasi password tidak cocok.", "danger");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  // Cek jika username sudah ada
  if (users.some((u) => u.username === username)) {
    let suggestions = [];
    for (let i = 0; i < 3; i++) {
      suggestions.push(`${username}${Math.floor(Math.random() * 900) + 100}`);
    }
    showNotification(
      `Username ini sudah digunakan. Coba: <strong>${suggestions.join(
        ", "
      )}</strong>`,
      "danger"
    );
    return;
  }

  // Tambah pengguna baru
  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));

  showNotification("Pendaftaran berhasil! Silakan login.", "success");
  setTimeout(() => {
    window.location.href = "login.html";
  }, 2000);
}

// Fungsi logout bisa dipanggil dari app.js
function handleLogout() {
  sessionStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
}
