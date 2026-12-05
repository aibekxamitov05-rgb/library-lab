// 13-апта: Daily Stand-up кестесіне жаңа жол қосу.
$("#dailyForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const row = $("#daily").insertRow();
  ["who", "yesterday", "today", "block"].forEach((name) => {
    row.insertCell().textContent = form.elements[name].value.trim() || "Жоқ";
  });
  form.reset();
});
