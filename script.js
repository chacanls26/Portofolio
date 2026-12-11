// =========================
// PERSONAL PORTFOLIO - NL
// JavaScript interactions
// =========================

// Tahun footer otomatis
document.getElementById("currentYear").textContent = new Date().getFullYear();

// Efek pergantian teks sederhana pada bagian hero
const roleElement = document.getElementById("typed-role");
const roles = ["Sistem Informasi", "Web Development Enthusiast", "Technology Learner"];
let roleIndex = 0;

setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  roleElement.style.opacity = "0";
  setTimeout(() => {
    roleElement.textContent = roles[roleIndex];
    roleElement.style.opacity = "1";
  }, 250);
}, 2600);
roleElement.style.transition = "opacity .25s ease";

// Filter proyek berdasarkan kategori
const filterButtons = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const selectedFilter = button.dataset.filter;
    projectItems.forEach((project) => {
      const category = project.dataset.category;
      const shouldShow = selectedFilter === "all" || selectedFilter === category;
      project.classList.toggle("hidden", !shouldShow);
    });
  });
});

// Navigasi aktif mengikuti section yang sedang terlihat
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".navbar .nav-link");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { threshold: 0.35 });

sections.forEach((section) => sectionObserver.observe(section));

// Tombol kembali ke atas
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 450);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Form kontak: membuka aplikasi email pengguna (tanpa backend)
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const message = document.getElementById("senderMessage").value.trim();

  // GANTI alamat di bawah ini dengan alamat email aktif pemilik portofolio
  const destinationEmail = "emailkamu@example.com";
  const subject = encodeURIComponent(`Pesan portofolio dari ${name}`);
  const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);

  window.location.href = `mailto:${destinationEmail}?subject=${subject}&body=${body}`;
});

// Tutup menu Bootstrap setelah link navigasi dipilih (khusus tampilan mobile)
const navCollapse = document.getElementById("mainNav");
document.querySelectorAll("#mainNav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (window.innerWidth < 992 && navCollapse.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
    }
  });
});
