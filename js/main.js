// Ортақ функциялар: вкладкалар, localStorage, хабарламалар.
const $ = (selector) => document.querySelector(selector);

const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* жеке режим */ }
  }
};

function say(element, text, ok) {
  element.textContent = text;
  element.className = "msg " + (ok ? "ok" : "err");
}

function openTab(id) {
  document.querySelectorAll(".tab").forEach((s) => s.classList.toggle("active", s.id === id));
  document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("active", b.dataset.tab === id));
}

document.querySelectorAll("#tabs button").forEach((button) => {
  button.addEventListener("click", () => {
    openTab(button.dataset.tab);
    history.replaceState(null, "", "#" + button.dataset.tab);
  });
});

if (/^#w1[0-5]$/.test(location.hash)) openTab(location.hash.slice(1));
