(() => {
  "use strict";
  const area = document.querySelector(".desktop-area");
  const jine = document.querySelector(".nso-jine");
  const titlebar = document.querySelector(".nso-jine-head");
  const minimize = document.querySelector("#jine-minimize");
  const close = document.querySelector("#jine-close");
  const restore = document.querySelector("#jine-restore");
  if (!area || !jine || !titlebar) return;

  const setVisible = visible => {
    jine.hidden = !visible;
    restore?.classList.toggle("active", visible);
    if (visible && window.matchMedia("(max-width: 620px)").matches) {
      jine.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };
  minimize?.addEventListener("click", () => setVisible(false));
  close?.addEventListener("click", () => setVisible(false));
  restore?.addEventListener("click", () => setVisible(true));
  restore?.classList.add("active");
  document.querySelectorAll("[data-jine-open]").forEach(button => {
    button.addEventListener("click", () => setVisible(true));
  });

  let drag = null;
  titlebar.addEventListener("pointerdown", event => {
    if (event.target.closest("button") || window.matchMedia("(max-width: 620px)").matches) return;
    const rect = jine.getBoundingClientRect();
    const areaRect = area.getBoundingClientRect();
    drag = { x: event.clientX - rect.left, y: event.clientY - rect.top, areaRect };
    jine.style.left = (rect.left - areaRect.left) + "px";
    jine.style.top = (rect.top - areaRect.top) + "px";
    jine.style.right = "auto";
    jine.style.bottom = "auto";
    titlebar.setPointerCapture(event.pointerId);
    jine.classList.add("is-dragging");
  });
  titlebar.addEventListener("pointermove", event => {
    if (!drag) return;
    const maxX = Math.max(0, drag.areaRect.width - jine.offsetWidth);
    const maxY = Math.max(0, drag.areaRect.height - jine.offsetHeight);
    jine.style.left = Math.max(0, Math.min(maxX, event.clientX - drag.areaRect.left - drag.x)) + "px";
    jine.style.top = Math.max(0, Math.min(maxY, event.clientY - drag.areaRect.top - drag.y)) + "px";
  });
  const stop = () => { drag = null; jine.classList.remove("is-dragging"); };
  titlebar.addEventListener("pointerup", stop);
  titlebar.addEventListener("pointercancel", stop);
})();