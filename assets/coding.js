
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  document.querySelectorAll("[data-menu]").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelector(".sidebar")?.classList.toggle("open");
    });
  });
});
