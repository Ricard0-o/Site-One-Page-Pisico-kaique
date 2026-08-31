(function () {
  "use strict";

  /* ---------- ano no rodapé ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- menu mobile ---------- */
  var navToggle = document.getElementById("navToggle");
  var navList = document.getElementById("navList");

  if (navToggle && navList) {
    navToggle.addEventListener("click", function () {
      var isOpen = navList.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navList.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navList.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- header com sombra ao rolar ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.style.boxShadow = window.scrollY > 24
        ? "0 8px 24px -16px rgba(0,0,0,.5)"
        : "none";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- revelação suave ao rolar ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* ---------- termômetro emocional ---------- */
  var moodData = [
    {
      message: "Dias assim pesam mais, e tudo bem sentir isso. Você não precisa atravessar sozinho.",
      tip: "Nomeie, em uma frase, o que mais pesa agora — só para você."
    },
    {
      message: "Parece que hoje exige mais energia do que o normal. Seja gentil com o seu ritmo.",
      tip: "Beba um copo de água e faça uma pausa de 5 minutos antes da próxima tarefa."
    },
    {
      message: "Um dia neutro também é informação. Vale observar o que está por trás dessa estabilidade.",
      tip: "Anote uma coisa, só uma, que você sentiu hoje — sem julgar."
    },
    {
      message: "Que bom notar isso. Vale registrar o que contribuiu para esse bem-estar.",
      tip: "Relembre esse momento antes de dormir hoje."
    },
    {
      message: "Ótimo sinal. Dias assim merecem ser celebrados, mesmo em silêncio.",
      tip: "Compartilhe esse sentimento com alguém importante para você."
    }
  ];

  var moodSlider = document.getElementById("moodSlider");
  var moodMessage = document.getElementById("moodMessage");
  var moodTip = document.getElementById("moodTip");

  function updateMood() {
    var i = parseInt(moodSlider.value, 10);
    var data = moodData[i];
    if (!data) return;
    moodMessage.textContent = data.message;
    moodTip.innerHTML = "<strong>Pequeno gesto:</strong> " + data.tip;
  }

  if (moodSlider && moodMessage && moodTip) {
    moodSlider.addEventListener("input", updateMood);
    updateMood();
  }

  /* ---------- respiração guiada (ciclo 4-4-4-4) ---------- */
  var breathingToggle = document.getElementById("breathingToggle");
  var breathingCircle = document.getElementById("breathingCircle");
  var breathingText = document.getElementById("breathingText");
  var breathingInterval = null;
  var breathingActive = false;

  var phrases = ["Inspire", "Segure", "Expire", "Segure"];

  function stepBreathing() {
    var i = 0;
    breathingText.textContent = phrases[i];
    breathingInterval = setInterval(function () {
      i = (i + 1) % phrases.length;
      breathingText.textContent = phrases[i];
    }, 4000);
  }

  if (breathingToggle && breathingCircle && breathingText) {
    breathingToggle.addEventListener("click", function () {
      breathingActive = !breathingActive;

      if (breathingActive) {
        breathingCircle.classList.add("is-breathing");
        breathingToggle.textContent = "Encerrar";
        stepBreathing();
      } else {
        breathingCircle.classList.remove("is-breathing");
        breathingToggle.textContent = "Respirar comigo";
        breathingText.textContent = "Pronto";
        clearInterval(breathingInterval);
      }
    });
  }
})();
