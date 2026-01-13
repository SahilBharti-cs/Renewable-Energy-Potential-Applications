document.addEventListener("DOMContentLoaded", () => {

  /* ✅ Toast popup */
  const toast = document.getElementById("downloadToast");

  function showToast(message) {
    if (!toast) return;

    toast.innerText = message;
    toast.classList.add("show");

    setTimeout(() => toast.classList.remove("show"), 3000);
  }

  /* ✅ Download click popup */
  document.querySelectorAll(".download-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      showToast("✅ Download started...");
    });
  });

  /* ✅ Premium Scroll Reveal (IntersectionObserver) */
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        obs.unobserve(entry.target); // ✅ animate only once
      }
    });
  }, { threshold: 0.18 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

});
