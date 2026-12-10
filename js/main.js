/**
 * Orquestador principal de la Landing Page ODS 6
 */
document.addEventListener("DOMContentLoaded", () => {
  // Navegación móvil
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // Inicialización de los 3 módulos funcionales
  if (typeof WaterCalculator !== "undefined") WaterCalculator.init();
  if (typeof ImpactSimulator !== "undefined") ImpactSimulator.init();
  if (typeof OdsQuiz !== "undefined") OdsQuiz.init();
});
