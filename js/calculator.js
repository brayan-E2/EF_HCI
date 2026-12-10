/**
 * Funcionalidad 01: Calculadora de Consumo Hídrico Doméstico
 * Evalúa el consumo diario por persona frente al umbral de 100 L/día de la OMS.
 */
const WaterCalculator = (() => {
  const CONSTANTS = {
    SHOWER_LITERS_PER_MIN: 12,
    TOILET_LITERS_PER_FLUSH: 6,
    WASHING_LITERS_PER_LOAD: 65,
    FAUCET_LITERS_PER_MIN: 8,
    OMS_TARGET_LITERS: 100
  };

  function init() {
    const form = document.getElementById("waterCalcForm");
    if (!form) return;

    const inputs = form.querySelectorAll('input[type="range"]');
    inputs.forEach((input) => {
      input.addEventListener("input", calculate);
    });

    calculate();
  }

  function calculate() {
    const members = Number(document.getElementById("members").value);
    const showerMin = Number(document.getElementById("showerMin").value);
    const toiletUses = Number(document.getElementById("toiletUses").value);
    const washLoads = Number(document.getElementById("washLoads").value);
    const dishMin = Number(document.getElementById("dishMin").value);

    // Actualizar etiquetas de control
    document.getElementById("membersVal").textContent = members;
    document.getElementById("showerMinVal").textContent = showerMin;
    document.getElementById("toiletUsesVal").textContent = toiletUses;
    document.getElementById("washLoadsVal").textContent = washLoads;
    document.getElementById("dishMinVal").textContent = dishMin;

    // Cálculos diarios por categoría (en litros para todo el hogar)
    const showerDaily = members * showerMin * CONSTANTS.SHOWER_LITERS_PER_MIN;
    const toiletDaily = members * toiletUses * CONSTANTS.TOILET_LITERS_PER_FLUSH;
    const laundryDaily = (washLoads * CONSTANTS.WASHING_LITERS_PER_LOAD) / 7;
    const faucetDaily = members * dishMin * CONSTANTS.FAUCET_LITERS_PER_MIN;

    const totalHouseholdDaily = showerDaily + toiletDaily + laundryDaily + faucetDaily;
    const perCapitaDaily = Math.round(totalHouseholdDaily / members);
    const householdMonthlyM3 = ((totalHouseholdDaily * 30) / 1000).toFixed(1);

    document.getElementById("perCapitaDaily").textContent = `${perCapitaDaily} L`;
    document.getElementById("householdMonthly").textContent = `${householdMonthlyM3} m³`;

    // Barra de progreso (escala máxima visual: 250 L/persona/día)
    const progressBar = document.getElementById("omsProgressBar");
    const pct = Math.min((perCapitaDaily / 250) * 100, 100);
    progressBar.style.width = `${pct}%`;

    const banner = document.getElementById("calcStatusBanner");
    banner.className = "status-banner";

    if (perCapitaDaily <= CONSTANTS.OMS_TARGET_LITERS) {
      progressBar.style.backgroundColor = "#16a34a";
      banner.classList.add("status-optimal");
      banner.textContent = "Consumo eficiente: Estás dentro del umbral recomendado por la OMS (≤ 100 L/día).";
    } else if (perCapitaDaily <= 160) {
      progressBar.style.backgroundColor = "#d97706";
      banner.classList.add("status-moderate");
      banner.textContent = `Consumo moderado: Superas por ${perCapitaDaily - 100} L/día la meta OMS. Revisa el simulador de ahorro.`;
    } else {
      progressBar.style.backgroundColor = "#dc2626";
      banner.classList.add("status-high");
      banner.textContent = `Consumo elevado: Superas en ${perCapitaDaily - 100} L/día el estándar OMS. Se requieren medidas de eficiencia.`;
    }

    // Desglose porcentual
    const breakdownList = document.getElementById("calcBreakdown");
    const items = [
      { label: "Ducha", val: showerDaily },
      { label: "Inodoro", val: toiletDaily },
      { label: "Grifos (cocina/aseo)", val: faucetDaily },
      { label: "Lavadora", val: laundryDaily }
    ];

    breakdownList.innerHTML = items
      .map((item) => {
        const share = totalHouseholdDaily > 0 ? Math.round((item.val / totalHouseholdDaily) * 100) : 0;
        return `<li><span>${item.label}</span><strong>${Math.round(item.val)} L/día (${share}%)</strong></li>`;
      })
      .join("");
  }

  return { init };
})();
