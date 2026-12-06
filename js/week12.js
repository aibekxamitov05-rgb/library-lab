// 12-апта: SQL Injection (имитация) және XSS демонстрациясы.
(() => {
  const books = [
    { title: "Абай жолы", author: "М. Әуезов", hidden: false },
    { title: "Көшпенділер", author: "І. Есенберлин", hidden: false },
    { title: "Менің атым Қожа", author: "Б. Соқпақбаев", hidden: false },
    { title: "Ұшқан ұя", author: "Б. Момышұлы", hidden: false },
    { title: "ЖАБЫҚ: қызметкерлерге арналған есеп", author: "Әкімші", hidden: true }
  ];
  let protectedMode = true;

  $("#shield").addEventListener("click", (event) => {
    protectedMode = !protectedMode;
    const button = event.currentTarget;
    button.textContent = protectedMode ? "🛡️ Қорғаныс ҚОСУЛЫ" : "⚠️ Қорғаныс ӨШІРУЛІ (осалдықты көрсету үшін)";
    button.className = "shield " + (protectedMode ? "on" : "off");
    button.setAttribute("aria-pressed", String(protectedMode));
    $("#sql").textContent = "—";
    $("#results").replaceChildren();
    $("#searchMsg").textContent = "";
    $("#comments").replaceChildren();
    $("#commentMsg").textContent = "";
  });

  document.querySelectorAll("[data-fill]").forEach((button) => {
    button.addEventListener("click", () => ($("#" + button.dataset.fill).value = button.dataset.value));
  });

  const findExact = (title) => books.filter((b) => !b.hidden && b.title === title);

  // Осал сұраудың нәтижесін имитациялайды.
  function runUnsafe(input) {
    if (!input.includes("'")) return { rows: findExact(input) };
    const attack = input.match(/^[^']*'\s*OR\s*'([^']*)'\s*=\s*'([^']*)$/i);
    if (!attack) return { error: "SQL синтаксис қатесі: тырнақша сұрауды бұзды" };
    const always = attack[1] === attack[2];
    return { rows: always ? books : [], injected: always };
  }

  function showBooks(rows) {
    const table = $("#results");
    table.replaceChildren();
    rows.forEach((book) => {
      const row = table.insertRow();
      [book.title, book.author, book.hidden ? "🔒 жасырын жазба" : "ашық"].forEach(
        (value) => (row.insertCell().textContent = value)
      );
    });
  }

  $("#searchForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = $("#query").value;
    let result;
    if (protectedMode) {
      $("#sql").textContent =
        "SELECT * FROM books WHERE hidden = 0 AND title = ?\nПараметр: " + JSON.stringify(input);
      result = { rows: findExact(input) };
    } else {
      $("#sql").textContent = `SELECT * FROM books WHERE hidden = 0 AND title = '${input}'`;
      result = runUnsafe(input);
    }
    showBooks(result.rows || []);
    const message = $("#searchMsg");
    if (result.error) say(message, "❌ " + result.error, false);
    else if (result.injected) say(message, "⚠️ SQL Injection сәтті өтті: жасырын жазба ашылды!", false);
    else say(message, `Табылды: ${result.rows.length}` + (protectedMode ? " · енгізу тек мәтін ретінде өңделді" : ""), true);
  });

  $("#commentForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const text = $("#comment").value;
    if (!text.trim()) return say($("#commentMsg"), "Пікір жазыңыз", false);
    let item;
    if (protectedMode) {
      item = document.createElement("div");
      item.textContent = text; // HTML ретінде орындалмайды
      say($("#commentMsg"), "✅ Пікір жай мәтін ретінде шығарылды", true);
    } else {
      item = document.createElement("iframe");
      item.title = "Осал пікір (оқшауланған)";
      // allow-same-origin ӘДЕЙІ берілмеген
      item.setAttribute("sandbox", "allow-scripts allow-modals");
      item.srcdoc = '<meta charset="utf-8"><body style="font-family:sans-serif">' + text;
      say($("#commentMsg"), "⚠️ Пікір HTML ретінде қойылды: ішіндегі скрипт орындалады!", false);
    }
    item.className = "comment";
    $("#comments").prepend(item);
  });

  $("#clearComments").addEventListener("click", () => {
    $("#comments").replaceChildren();
    $("#commentMsg").textContent = "";
    $("#comment").value = "";
  });
})();
