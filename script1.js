document.addEventListener("DOMContentLoaded", function () {
  
  // Ambil semua tombol navigasi atas & link menu di footer
  const navButtons = document.querySelectorAll(".nav-btn");
  const footerLinks = document.querySelectorAll(".footer-link");
  
  // Ambil semua container halaman
  const pages = document.querySelectorAll(".page-section");

  // Fungsi Inti untuk Berpindah Halaman
  function switchPage(targetPageId) {
    // 1. Sembunyikan semua halaman & hapus status aktif
    pages.forEach(page => {
      page.classList.remove("active");
    });

    // 2. Tampilkan halaman yang dituju
    const activePage = document.getElementById(`page-${targetPageId}`);
    if (activePage) {
      activePage.classList.add("active");
    }

    // 3. Sinkronisasi status aktif kelas CSS pada navbar atas
    navButtons.forEach(btn => {
      if (btn.getAttribute("data-target") === targetPageId) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    // 4. Reset posisi scroll container kembali ke atas saat ganti halaman
    document.querySelector(".phone-container").scrollTop = 0;
  }

  // Event Listener untuk Tombol Navbar Atas
  navButtons.forEach(button => {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      const target = this.getAttribute("data-target");
      switchPage(target);
    });
  });

  // Event Listener untuk Link Navigasi Cepat di Footer
  footerLinks.forEach(link => {
    link.addEventListener("click", function () {
      const target = this.getAttribute("data-target");
      switchPage(target);
    });
  });

  // Hubungkan tombol "Belanja" di Banner Utama langsung ke Halaman Katalog Produk
  const heroBelanjaBtn = document.getElementById("hero-belanja-btn");
  if (heroBelanjaBtn) {
    heroBelanjaBtn.addEventListener("click", function (e) {
      e.preventDefault();
      switchPage("produk"); // Otomatis lompat ke halaman produk
    });
  }
});