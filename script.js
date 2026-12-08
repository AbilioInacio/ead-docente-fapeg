/* EAD Docente — melhorias progressivas da página inicial */
(() => {
  "use strict";

  /* Saudação de acordo com o horário */
  const greeting = document.getElementById("greeting-text");
  if (greeting) {
    const hour = new Date().getHours();
    let period = "Olá";
    if (hour >= 5 && hour < 12) period = "Bom dia";
    else if (hour >= 12 && hour < 18) period = "Boa tarde";
    else if (hour >= 18 || hour < 5) period = "Boa noite";
    greeting.textContent = `${period}, educador(a)!`;
  }

  /* Ano do rodapé */
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  /* Revelação suave dos blocos ao rolar */
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const showAll = () => {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  };

  if (!("IntersectionObserver" in window) || reduceMotion.matches) {
    showAll();
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -32px 0px" }
    );

    revealItems.forEach((item, index) => {
      item.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 90}ms`);
      observer.observe(item);
    });

    /* Rede de segurança: nada fica escondido se o observer falhar */
    window.setTimeout(showAll, 2500);
  }

  /* Se o usuário mudar a preferência de movimento, mostra tudo */
  if (typeof reduceMotion.addEventListener === "function") {
    reduceMotion.addEventListener("change", (event) => {
      if (event.matches) showAll();
    });
  }
})();
