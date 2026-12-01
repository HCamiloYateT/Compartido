(function () {
  "use strict";

  document.addEventListener("click", function (event) {
    var button = event.target.closest("button[data-racafe-row-input][data-racafe-row-value]");
    if (!button || button.disabled || !window.Shiny) return;
    window.Shiny.setInputValue(button.dataset.racafeRowInput,
      JSON.parse(button.dataset.racafeRowValue), { priority: "event" });
  });
}());
