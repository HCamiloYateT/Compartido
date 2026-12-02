(() => {
  const aplicar = (raiz) => {
    for (const nodo of raiz.querySelectorAll("[data-racafe-color]")) {
      if (/^#[0-9a-f]{6}$/i.test(nodo.dataset.racafeColor)) {
        nodo.style.setProperty("--rm-color", nodo.dataset.racafeColor);
      }
    }
    for (const nodo of raiz.querySelectorAll("[data-racafe-peso]")) {
      const peso = Number(nodo.dataset.racafePeso);
      if (Number.isFinite(peso) && peso > 0) nodo.style.setProperty("--rm-segmento", peso);
    }
  };

  document.addEventListener("click", (evento) => {
    const boton = evento.target.closest("[data-racafe-colapsable], [data-racafe-colapsables]");
    if (!boton) return;
    if (boton.dataset.racafeColapsable) {
      const tarjeta = document.getElementById(boton.dataset.racafeColapsable);
      if (tarjeta instanceof HTMLDetailsElement) tarjeta.open = !tarjeta.open;
      return;
    }
    const panel = document.getElementById(boton.dataset.racafeColapsables);
    if (!panel) return;
    for (const tarjeta of panel.querySelectorAll("details")) tarjeta.open = boton.dataset.racafeAbrir === "true";
  });

  document.addEventListener("toggle", (evento) => {
    const tarjeta = evento.target;
    if (!(tarjeta instanceof HTMLDetailsElement) || !tarjeta.closest(".crm-lineas")) return;
    for (const boton of tarjeta.closest(".crm-lineas").querySelectorAll("[data-racafe-colapsable]")) {
      if (boton.dataset.racafeColapsable === tarjeta.id) boton.setAttribute("aria-expanded", String(tarjeta.open));
    }
  }, true);

  const iniciar = () => {
    aplicar(document);
    new MutationObserver((cambios) => {
      for (const cambio of cambios) {
        for (const nodo of cambio.addedNodes) {
          if (nodo instanceof Element) aplicar(nodo.parentElement || nodo);
        }
      }
    }).observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar, { once: true });
  else iniciar();
})();
