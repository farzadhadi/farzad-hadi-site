const toggleBtn = document.getElementById("lang-toggle");
let currentLang = "fa";

toggleBtn.addEventListener("click", () => {
  currentLang = currentLang === "fa" ? "en" : "fa";
  document.querySelectorAll("[data-fa]").forEach(el => {
    el.innerText = currentLang === "fa" ? el.getAttribute("data-fa") : el.getAttribute("data-en");
  });
  toggleBtn.innerText = currentLang === "fa" ? "FA | EN" : "EN | FA";
  document.body.dir = currentLang === "fa" ? "rtl" : "ltr";
});