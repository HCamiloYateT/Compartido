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

  const sincronizar = (panel) => {
    const tarjetas = [...panel.querySelectorAll("details")];
    if (!tarjetas.length) return;
    const abierto = tarjetas.every((tarjeta) => tarjeta.open);
    const boton = [...document.querySelectorAll("[data-racafe-colapsables]")]
      .find((control) => control.dataset.racafeColapsables === panel.id);
    if (!boton) return;
    boton.setAttribute("aria-expanded", String(abierto));
    const etiqueta = boton.querySelector("[data-racafe-etiqueta]");
    if (etiqueta) etiqueta.textContent = abierto ? "Contraer todo" : "Expandir todo";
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
    const tarjetas = [...panel.querySelectorAll("details")];
    const abrir = boton.hasAttribute("data-racafe-abrir")
      ? boton.dataset.racafeAbrir === "true" : !tarjetas.every((tarjeta) => tarjeta.open);
    for (const tarjeta of tarjetas) tarjeta.open = abrir;
    sincronizar(panel);
  });

  document.addEventListener("toggle", (evento) => {
    const tarjeta = evento.target;
    if (!(tarjeta instanceof HTMLDetailsElement) || !tarjeta.closest(".crm-lineas")) return;
    const panel = tarjeta.parentElement;
    if (panel) sincronizar(panel);
    for (const boton of panel.parentElement.querySelectorAll("[data-racafe-colapsable]")) {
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
