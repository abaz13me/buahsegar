// Data buah-buahan
const dataBuah = {
  mangga: {
    nama: "Mangga",
    gambar: "images/mangga.jpg",
    deskripsi:
      'Dikenal sebagai "raja buah", mangga memiliki rasa manis dan aroma yang khas.',
    manfaat: [
      "Meningkatkan sistem kekebalan tubuh (Vitamin C).",
      "Menjaga kesehatan mata (Vitamin A).",
      "Membantu melancarkan pencernaan.",
    ],
  },
  semangka: {
    nama: "Semangka",
    gambar: "images/semangka.jpg",
    deskripsi: "Buah yang sangat menyegarkan dengan kandungan air yang tinggi.",
    manfaat: [
      "Menghidrasi tubuh secara alami.",
      "Sumber antioksidan likopen yang baik untuk jantung.",
      "Membantu meredakan nyeri otot.",
    ],
  },
  pisang: {
    nama: "Pisang",
    gambar: "images/pisang.jpg",
    deskripsi: "Sumber energi yang baik dan kaya akan potasium.",
    manfaat: [
      "Sumber potasium yang baik untuk kesehatan jantung.",
      "Membantu mengatur tekanan darah.",
      "Meningkatkan energi secara cepat.",
    ],
  },
  melon: {
    nama: "Melon",
    gambar: "images/melon.jpg",
    deskripsi:
      "Memiliki rasa manis dan menyegarkan dengan daging buah yang lembut.",
    manfaat: [
      "Menjaga kesehatan kulit karena kaya vitamin C.",
      "Mendukung kesehatan pencernaan.",
      "Kaya akan kalium.",
    ],
  },
  anggur: {
    nama: "Anggur",
    gambar: "images/anggur.jpg",
    deskripsi: "Kaya akan antioksidan dan hadir dalam berbagai warna dan rasa.",
    manfaat: [
      "Melindungi sel tubuh dari kerusakan (antioksidan).",
      "Baik untuk kesehatan jantung.",
      "Meningkatkan fungsi otak.",
    ],
  },
  alpukat: {
    nama: "Alpukat",
    gambar: "images/alpukat.jpg",
    deskripsi: "Dikenal dengan lemak sehatnya, memiliki tekstur creamy.",
    manfaat: [
      "Sumber lemak sehat yang baik untuk jantung.",
      "Kaya akan serat.",
      "Mengandung lebih banyak potasium daripada pisang.",
    ],
  },
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Cek status login
  const loggedInUser = JSON.parse(sessionStorage.getItem("loggedInUser"));
  if (!loggedInUser) {
    window.location.href = "login.html";
    return; // Hentikan eksekusi script jika belum login
  }

  // 2. Render Navigasi
  renderNavbar(loggedInUser.username);

  // 3. Render Daftar Buah
  renderFruitList();
});

function renderNavbar(username) {
  const navbarContainer = document.getElementById("navbar-container");
  navbarContainer.innerHTML = `
        <div class="container">
            <a class="navbar-brand fw-bold" href="index.html">🍉 Fresh Fruits</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav ms-auto align-items-center">
                    <li class="nav-item"><a class="nav-link" href="index.html">Beranda</a></li>
                    <li class="nav-item"><a class="nav-link" href="#daftar-buah">Daftar Buah</a></li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                            Hi, ${username}
                        </a>
                        <ul class="dropdown-menu dropdown-menu-end">
                            <li><a class="dropdown-item" href="#" id="logout-btn">Logout</a></li>
                        </ul>
                    </li>
                </ul>
            </div>
        </div>
    `;
  // Tambahkan event listener untuk tombol logout
  document.getElementById("logout-btn").addEventListener("click", () => {
    sessionStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
  });
}

function renderFruitList() {
  const fruitContainer = document.getElementById("fruit-list-container");
  fruitContainer.innerHTML = ""; // Kosongkan dulu
  for (const key in dataBuah) {
    const buah = dataBuah[key];
    const card = `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card shadow-sm h-100 fruit-card">
                    <img src="${buah.gambar}" class="card-img-top" alt="${buah.nama}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${buah.nama}</h5>
                        <p class="card-text">${buah.deskripsi}</p>
                        <button class="btn btn-success mt-auto" onclick="showDetail('${key}')">Lihat Detail</button>
                    </div>
                </div>
            </div>
        `;
    fruitContainer.innerHTML += card;
  }
}

function showDetail(fruitKey) {
  const buah = dataBuah[fruitKey];
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");

  modalTitle.textContent = buah.nama;
  modalBody.innerHTML = `
        <div class="row">
            <div class="col-md-5">
                <img src="${
                  buah.gambar
                }" class="img-fluid rounded shadow-sm" alt="${buah.nama}">
            </div>
            <div class="col-md-7">
                <p class="lead">${buah.deskripsi}</p>
                <h5 class="mt-3">Manfaat Utama:</h5>
                <ul class="list-group list-group-flush">
                    ${buah.manfaat
                      .map(
                        (item) => `<li class="list-group-item">✅ ${item}</li>`
                      )
                      .join("")}
                </ul>
            </div>
        </div>
    `;

  const fruitModal = new bootstrap.Modal(
    document.getElementById("fruitDetailModal")
  );
  fruitModal.show();
}
