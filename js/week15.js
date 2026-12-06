// 15-апта: рефакторингке дейінгі және кейінгі код. Экранда дәл осы функциялар көрсетіледі.

// ---------- ДЕЙІН ----------
function f(d) {
  var s = "";
  var x = 0;
  for (var i = 0; i < d.length; i++) {
    if (d[i].g == 1) {
      s = s + d[i].t + " (" + d[i].a + ") - роман";
      if (d[i].f == true) { s = s + " [бар]"; x = x + 1; } else { s = s + " [жоқ]"; }
      s = s + "\n";
    }
    if (d[i].g == 2) {
      s = s + d[i].t + " (" + d[i].a + ") - повесть";
      if (d[i].f == true) { s = s + " [бар]"; x = x + 1; } else { s = s + " [жоқ]"; }
      s = s + "\n";
    }
    if (d[i].g == 3) {
      s = s + d[i].t + " (" + d[i].a + ") - поэзия";
      if (d[i].f == true) { s = s + " [бар]"; x = x + 1; } else { s = s + " [жоқ]"; }
      s = s + "\n";
    }
  }
  s = s + "Қолжетімді: " + x;
  return s;
}

// ---------- КЕЙІН ----------
const GENRES = { 1: "роман", 2: "повесть", 3: "поэзия" };

function formatBook({ t: title, a: author, g: genreId, f: isAvailable }) {
  const status = isAvailable ? "бар" : "жоқ";
  return `${title} (${author}) - ${GENRES[genreId]} [${status}]`;
}

function countAvailable(books) {
  return books.filter((book) => book.f).length;
}

function buildReport(books) {
  const known = books.filter((book) => book.g in GENRES);
  const total = `Қолжетімді: ${countAvailable(known)}`;
  return [...known.map(formatBook), total].join("\n");
}

// ---------- Экранға шығару ----------
(() => {
  const sample = [
    { t: "Абай жолы", a: "М. Әуезов", g: 1, f: true },
    { t: "Менің атым Қожа", a: "Б. Соқпақбаев", g: 2, f: false },
    { t: "Қара сөздер мен өлеңдер", a: "Абай", g: 3, f: true }
  ];

  $("#badCode").textContent = f.toString();
  $("#goodCode").textContent = [
    "const GENRES = " + JSON.stringify(GENRES) + ";",
    formatBook.toString(),
    countAvailable.toString(),
    buildReport.toString()
  ].join("\n\n");

  $("#compare").addEventListener("click", () => {
    const before = f(sample);
    const after = buildReport(sample);
    $("#badOut").textContent = "Дейін:\n" + before;
    $("#goodOut").textContent = "Кейін:\n" + after;
    const same = before === after;
    say($("#compareMsg"), same ? "✅ Нәтиже бірдей: сыртқы әрекет өзгерген жоқ" : "❌ Нәтиже әртүрлі", same);
  });
})();
