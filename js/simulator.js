/**
 * Funcionalidad 02: Simulador de Impacto y Ahorro Hídrico
 * Proyecta ahorro anual individual y a escala comunitaria (1,000 hogares).
 */
const ImpactSimulator = (() => {
  const DAYS_PER_YEAR = 365;
  const COMMUNITY_HOUSEHOLDS = 1000;
  const OLYMPIC_POOL_M3 = 2500;
  const BASIC_DAILY_NEED_L = 100;

  function init() {
    const checkboxes = document.querySelectorAll(".sim-action");
    if (!checkboxes.length) return;

    checkboxes.forEach((cb) => {
      cb.addEventListener("change", updateSimulation);
    });

    updateSimulation();
  }

  function updateSimulation() {
    const checkboxes = document.querySelectorAll(".sim-action:checked");
    let dailySavedLiters = 0;

    checkboxes.forEach((cb) => {
      dailySavedLiters += Number(cb.dataset.litersDay || 0);
    });

    const annualHouseholdLiters = dailySavedLiters * DAYS_PER_YEAR;
    const communityAnnualM3 = (annualHouseholdLiters * COMMUNITY_HOUSEHOLDS) / 1000;
    const eqPeopleDays = Math.round(annualHouseholdLiters / BASIC_DAILY_NEED_L);
    const eqPools = (communityAnnualM3 / OLYMPIC_POOL_M3).toFixed(2);

    document.getElementById("annualHouseholdSave").textContent =
      `${annualHouseholdLiters.toLocaleString("es-PE")} L`;
    document.getElementById("communitySave").textContent =
      `${Math.round(communityAnnualM3).toLocaleString("es-PE")} m³`;
    document.getElementById("eqPeopleDays").textContent =
      eqPeopleDays.toLocaleString("es-PE");
    document.getElementById("eqPools").textContent = eqPools;
  }

  return { init };
})();
