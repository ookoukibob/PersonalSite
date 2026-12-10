/* ASCII_Image browser renderer — a small JS port of ascii_image.core.
 * Uses the same character ramp, luminance weights and source-color preservation.
 * The original Python desktop application remains independent; no server/API is used.
 */
(() => {
  "use strict";
  const source = document.querySelector(".desktop-cat img");
  const target = document.querySelector("#ascii-portrait");
  const wallpaper = document.querySelector("#ascii-wallpaper");
  const shell = document.querySelector(".desktop-shell");
  if (!source || !target) return;

  const CHARSET = "@%#*+=-:. ";
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  let renderFrame = 0;

  function render() {
    cancelAnimationFrame(renderFrame);
    renderFrame = requestAnimationFrame(() => {
      if (!source.complete || !source.naturalWidth || !source.naturalHeight) return;
      try {
        const box = target.getBoundingClientRect();
        const fontSize = parseFloat(getComputedStyle(target).fontSize) || 5;
        const columns = clamp(Math.floor(box.width / (fontSize * 0.62)), 44, 88);
        const rows = Math.max(1, Math.round(columns * source.naturalHeight / source.naturalWidth * 0.5));
        const canvas = document.createElement("canvas");
        canvas.width = columns;
        canvas.height = rows;
        const context = canvas.getContext("2d", { willReadFrequently: true });
        if (!context) throw new Error("Canvas unavailable");
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";
        context.fillStyle = "#000";
        context.fillRect(0, 0, columns, rows);
        context.drawImage(source, 0, 0, columns, rows);
        const pixels = context.getImageData(0, 0, columns, rows).data;
        const fragment = document.createDocumentFragment();

        for (let y = 0; y < rows; y++) {
          const line = document.createElement("span");
          line.className = "ascii-row";
          for (let x = 0; x < columns; x++) {
            const offset = (y * columns + x) * 4;
            const red = pixels[offset], green = pixels[offset + 1], blue = pixels[offset + 2];
            const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
            const index = Math.round((1 - luminance / 255) * (CHARSET.length - 1));
            const cell = document.createElement("span");
            cell.style.color = `rgb(${red} ${green} ${blue})`;
            cell.textContent = CHARSET[index];
            line.appendChild(cell);
          }
          fragment.appendChild(line);
        }
        target.replaceChildren(fragment);
        if (wallpaper) wallpaper.replaceChildren(...[...target.children].map(row => row.cloneNode(true)));
        shell?.classList.remove("ascii-rendering", "ascii-failed");
        target.setAttribute("aria-label", `Colored ASCII portrait, ${columns} columns by ${rows} rows`);
      } catch (error) {
        shell?.classList.add("ascii-failed");
        console.warn("ASCII portrait rendering failed; showing the source image.", error);
      }
    });
  }

  if (source.complete) render();
  else source.addEventListener("load", render, { once: true });
  source.addEventListener("error", () => shell?.classList.add("ascii-failed"), { once: true });

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(render);
    observer.observe(target);
  } else {
    window.addEventListener("resize", render, { passive: true });
  }
})();
