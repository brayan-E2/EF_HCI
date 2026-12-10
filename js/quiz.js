/**
 * Funcionalidad 03: Evaluación Interactiva de Cultura Hídrica y ODS 6
 */
const OdsQuiz = (() => {
  const QUESTIONS = [
    {
      question: "¿Cuál es el objetivo central del ODS 6 dentro de la Agenda 2030?",
      options: [
        "Privatizar todas las redes de distribución hídrica urbana.",
        "Garantizar la disponibilidad y la gestión sostenible del agua y el saneamiento para todos.",
        "Construir únicamente represas hidroeléctricas de gran escala."
      ],
      answer: 1,
      explanation: "El ODS 6 busca asegurar tanto el acceso universal al agua potable y saneamiento como la gestión sostenible de los ecosistemas hídricos."
    },
    {
      question: "¿Qué busca lograr específicamente la Meta 6.3 del ODS 6?",
      options: [
        "Reducir a la mitad el porcentaje de aguas residuales sin tratar y mejorar la calidad del agua.",
        "Eliminar el uso agrícola del agua dulce.",
        "Duplicar la extracción de aguas subterráneas fósiles."
      ],
      answer: 0,
      explanation: "La Meta 6.3 se enfoca en mejorar la calidad del agua reduciendo la contaminación y aumentando el reciclaje y la reutilización segura."
    },
    {
      question: "Aproximadamente, ¿qué porcentaje del agua dulce extraída a nivel mundial se destina a la agricultura?",
      options: [
        "Alrededor del 15%",
        "Alrededor del 70%",
        "Menos del 5%"
      ],
      answer: 1,
      explanation: "Según ONU-Agua, cerca del 70% de las extracciones mundiales de agua dulce se utilizan en el sector agrícola."
    },
    {
      question: "¿Cuántos litros de agua por persona al día considera la OMS como referencia para cubrir necesidades básicas de consumo e higiene?",
      options: [
        "20 litros/día",
        "100 litros/día",
        "450 litros/día"
      ],
      answer: 1,
      explanation: "La OMS señala que entre 50 y 100 litros por persona al día permiten cubrir las necesidades básicas y minimizar riesgos sanitarios."
    },
    {
      question: "¿Por qué la Meta 6.6 protege humedales, ríos, acuíferos y lagos?",
      options: [
        "Porque son ecosistemas esenciales que regulan el ciclo hidrológico y purifican el agua naturalmente.",
        "Únicamente por motivos de turismo recreativo.",
        "Para evitar la navegación fluvial comercial."
      ],
      answer: 0,
      explanation: "Los ecosistemas relacionados con el agua actúan como infraestructura natural indispensable para la recarga y filtración del recurso hídrico."
    }
  ];

  let currentIndex = 0;
  let score = 0;
  let answered = false;

  function init() {
    const nextBtn = document.getElementById("nextQuestionBtn");
    const restartBtn = document.getElementById("restartQuizBtn");
    if (!nextBtn || !restartBtn) return;

    nextBtn.addEventListener("click", () => {
      currentIndex++;
      renderQuestion();
    });

    restartBtn.addEventListener("click", () => {
      currentIndex = 0;
      score = 0;
      renderQuestion();
    });

    renderQuestion();
  }

  function renderQuestion() {
    answered = false;
    const progressEl = document.getElementById("quizProgress");
    const scoreEl = document.getElementById("quizScoreBadge");
    const questionEl = document.getElementById("quizQuestion");
    const optionsEl = document.getElementById("quizOptions");
    const feedbackEl = document.getElementById("quizFeedback");
    const nextBtn = document.getElementById("nextQuestionBtn");
    const restartBtn = document.getElementById("restartQuizBtn");

    scoreEl.textContent = `Puntaje: ${score}`;
    feedbackEl.classList.add("hidden");
    nextBtn.classList.add("hidden");
    restartBtn.classList.add("hidden");

    if (currentIndex >= QUESTIONS.length) {
      progressEl.textContent = "Evaluación completada";
      questionEl.textContent = `Resultado final: ${score} de ${QUESTIONS.length} respuestas correctas.`;
      optionsEl.innerHTML = "";
      feedbackEl.textContent =
        score >= 4
          ? "Dominio sólido de los indicadores técnicos y metas del ODS 6."
          : "Revisa las metas del ODS 6 en la sección superior y vuelve a intentarlo.";
      feedbackEl.classList.remove("hidden");
      restartBtn.classList.remove("hidden");
      return;
    }

    const current = QUESTIONS[currentIndex];
    progressEl.textContent = `Pregunta ${currentIndex + 1} de ${QUESTIONS.length}`;
    questionEl.textContent = current.question;

    optionsEl.innerHTML = "";
    current.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      btn.textContent = optText;
      btn.addEventListener("click", () => handleAnswer(idx, btn));
      optionsEl.appendChild(btn);
    });
  }

  function handleAnswer(selectedIndex, selectedBtn) {
    if (answered) return;
    answered = true;

    const current = QUESTIONS[currentIndex];
    const buttons = document.querySelectorAll(".quiz-option-btn");
    const feedbackEl = document.getElementById("quizFeedback");
    const nextBtn = document.getElementById("nextQuestionBtn");

    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === current.answer) {
        btn.classList.add("correct");
      }
    });

    if (selectedIndex === current.answer) {
      score++;
      document.getElementById("quizScoreBadge").textContent = `Puntaje: ${score}`;
    } else {
      selectedBtn.classList.add("incorrect");
    }

    feedbackEl.textContent = current.explanation;
    feedbackEl.classList.remove("hidden");
    nextBtn.textContent = currentIndex === QUESTIONS.length - 1 ? "Ver resultado" : "Siguiente pregunta";
    nextBtn.classList.remove("hidden");
  }

  return { init };
})();
