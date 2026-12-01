// =========================================================
// 1. KONFIGURASI LINK GOOGLE FORM
// =========================================================
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSebcNjlmQlXGDF7ol89F-yQjWeCYkoZC-Y4aPdIxQZlxUxoZg/viewform";

// =========================================================
// 2. KONFIGURASI GAMBAR PREVIEW ACAK
// Masukkan semua nama file gambar yang ada di folder assets/gambar/
// =========================================================
const PREVIEW_FOLDER = "assets/gambar/";
const PREVIEW_IMAGES = [
  "ss1.png",
  "ss2.png",
  "ss3.png",
  "ss4.png"
];
const SLIDE_INTERVAL_MS = 3500; // Ganti gambar setiap 3,5 detik

document.addEventListener("DOMContentLoaded", () => {
  // 1. Pasang link Google Form ke semua tombol CTA
  const gformButtons = document.querySelectorAll(".gform-link");
  gformButtons.forEach((btn) => {
    btn.setAttribute("href", GOOGLE_FORM_URL);
  });

  // 2. Toggle Menu Navbar untuk tampilan Mobile
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
      });
    });
  }

  // 3. Slideshow Acak untuk Preview UI
  const previewImg = document.getElementById("previewImage");
  const previewFallback = document.getElementById("previewFallback");

  if (previewImg && PREVIEW_IMAGES.length > 0) {
    let lastIndex = -1;

    // Fungsi pilih index acak yang tidak sama dengan gambar sebelumnya
    const getRandomIndex = () => {
      if (PREVIEW_IMAGES.length === 1) return 0;
      let nextIndex;
      do {
        nextIndex = Math.floor(Math.random() * PREVIEW_IMAGES.length);
      } while (nextIndex === lastIndex);
      return nextIndex;
    };

    // Jika gambar gagal dimuat (misal nama file salah), tampilkan fallback
    previewImg.addEventListener("error", () => {
      previewImg.style.display = "none";
      if (previewFallback) previewFallback.style.display = "flex";
    });

    previewImg.addEventListener("load", () => {
      previewImg.style.display = "block";
      if (previewFallback) previewFallback.style.display = "none";
    });

    // Tampilkan gambar acak pertama saat halaman dibuka
    lastIndex = getRandomIndex();
    previewImg.src = PREVIEW_FOLDER + PREVIEW_IMAGES[lastIndex];

    // Ganti gambar secara acak berkala dengan efek fade
    if (PREVIEW_IMAGES.length > 1) {
      setInterval(() => {
        previewImg.classList.add("fade-out");

        setTimeout(() => {
          lastIndex = getRandomIndex();
          previewImg.src = PREVIEW_FOLDER + PREVIEW_IMAGES[lastIndex];
          previewImg.classList.remove("fade-out");
        }, 450); // Sesuai durasi transition di CSS (0.45s)
      }, SLIDE_INTERVAL_MS);
    }
  }

  // 4. Animasi muncul halus saat di-scroll
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  // Render semua icon outline dari Lucide
  if (window.lucide) {
    lucide.createIcons();
  }
});