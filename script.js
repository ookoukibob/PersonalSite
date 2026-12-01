document.getElementById("year").textContent = new Date().getFullYear();

const clock = document.getElementById("clock");
function updateClock() {
  if (clock) clock.textContent = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
}
updateClock();
setInterval(updateClock, 30000);

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else revealItems.forEach(item => item.classList.add("visible"));

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// A tiny theme cycler: no preferences or tracking are stored.
const themes = ["", "theme-cyan", "theme-amber"];
let themeIndex = 0;
document.getElementById("theme-toggle")?.addEventListener("click", () => {
  themeIndex = (themeIndex + 1) % themes.length;
  document.body.classList.remove(...themes.filter(Boolean));
  if (themes[themeIndex]) document.body.classList.add(themes[themeIndex]);
});

// Reusable retro window for project details and the terminal.
const backdrop = document.getElementById("interaction-backdrop");
const dialogTitle = document.getElementById("interaction-title");
const dialogContent = document.getElementById("dialog-content");
const closeButton = document.getElementById("dialog-close");
let lastFocused = null;
function openWindow(title, content) {
  lastFocused = document.activeElement;
  dialogTitle.textContent = title;
  dialogContent.innerHTML = content;
  backdrop.hidden = false;
  closeButton.focus();
}
function closeWindow() {
  backdrop.hidden = true;
  dialogContent.innerHTML = "";
  lastFocused?.focus?.();
}
closeButton.addEventListener("click", closeWindow);
backdrop.addEventListener("click", event => { if (event.target === backdrop) closeWindow(); });
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !backdrop.hidden) closeWindow();
  if (event.key === "/" && backdrop.hidden && !["INPUT","TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    openTerminal();
  }
});

function openTerminal() {
  openWindow("SYSTEM_CONSOLE", `
    <p class="eyebrow">INTERACTIVE SHELL / TYPE A COMMAND</p>
    <div class="terminal-screen"><div class="terminal-output" id="terminal-output">OOKOUKIBOB.EXE [Version 2026.12]
Welcome, visitor. This shell is mostly harmless.

Available commands: help, projects, interests, about, github, x, clear, exit</div>
      <form class="terminal-form" id="terminal-form"><label for="terminal-input">&gt;</label><input id="terminal-input" autocomplete="off" spellcheck="false" aria-label="Terminal command" autofocus><button type="submit">RUN</button></form>
    </div>`);
  const form = document.getElementById("terminal-form");
  const input = document.getElementById("terminal-input");
  const output = document.getElementById("terminal-output");
  input.focus();
  form.addEventListener("submit", event => {
    event.preventDefault();
    const command = input.value.trim().toLowerCase();
    const responses = {
      help: "help       show this list\nprojects   jump to project folder\ninterests   jump to interests\nabout      jump to about\ngithub     open GitHub profile\nx          open X profile\nclear      clear terminal\nexit       close terminal",
      projects: "Opening /PROJECTS ...",
      interests: "Opening /INTERESTS ...",
      about: "Opening /ABOUT ...",
      github: "Opening GitHub profile ...",
      x: "Opening X profile ..."
    };
    if (command === "clear") output.textContent = "";
    else if (command === "exit") { closeWindow(); return; }
    else {
      const result = responses[command] || "Command not found. Type 'help' to see available commands.";
      output.textContent += "\n\n> " + command + "\n" + result;
      output.scrollTop = output.scrollHeight;
      if (["projects","interests","about"].includes(command)) {
        closeWindow();
        document.getElementById(command)?.scrollIntoView({behavior:"smooth"});
      }
      if (command === "github") window.open("https://github.com/ookoukibob","_blank","noopener");
      if (command === "x") window.open("https://x.com/OokoukiBob","_blank","noopener");
    }
    input.value = "";
    input.focus();
  });
}
document.getElementById("terminal-open")?.addEventListener("click", openTerminal);

// Project cards open an in-site information window; outbound GitHub links remain separate.
function showProject(card) {
  const title = card.querySelector("h3")?.textContent || "Project";
  const description = card.querySelector(".npn-description, .npn-lead, .project-card>p, .wide-card-inner p")?.textContent || "";
  const tags = [...card.querySelectorAll(".tags span")].map(node => node.textContent);
  const github = card.querySelector('a[href*="github.com"]')?.href;
  const status = card.querySelector(".npn-caveat")?.textContent || "";
  const tagsHtml = tags.map(tag => "<span>" + tag.replace(/[&<>"]/g, "") + "</span>").join("");
  const linkHtml = github ? '<p><a class="dialog-action" href="' + github + '" target="_blank" rel="noreferrer">VIEW ON GITHUB ↗</a></p>' : "";
  openWindow("PROJECT_INFO", '<p class="eyebrow">PROJECT DATABASE / ENTRY</p><h3>' + title.replace(/[&<>"]/g, "") + '</h3><p>' + description.replace(/[&<>"]/g, "") + '</p>' + (status ? '<p>' + status.replace(/[&<>"]/g, "") + '</p>' : "") + '<div class="dialog-tags">' + tagsHtml + '</div>' + linkHtml);
}
document.querySelectorAll(".project-card, .npn-window").forEach(card => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", "Open project details: " + (card.querySelector("h3")?.textContent || "NeuropharmacologyNext"));
  card.addEventListener("click", event => {
    if (event.target.closest("a")) return;
    showProject(card);
  });
  card.addEventListener("keydown", event => {
    if ((event.key === "Enter" || event.key === " ") && !event.target.closest("a")) {
      event.preventDefault();
      showProject(card);
    }
  });
});

// The status panel cycles through small, intentionally non-personal messages.
const statusQuotes = [
  "“curiosity.exe<br>is still running”",
  "“compile first,<br>panic later”",
  "“one more small<br>side project”",
  "“the tabs are<br>not under control”"
];
const quote = document.querySelector(".widget-quote");
if (quote) {
  let quoteIndex = 0;
  setInterval(() => {
    quoteIndex = (quoteIndex + 1) % statusQuotes.length;
    quote.style.opacity = "0";
    setTimeout(() => { quote.innerHTML = statusQuotes[quoteIndex]; quote.style.opacity = "1"; }, 220);
  }, 6500);
}
