// 14-апта: Backlog және спринт тақтасы.
(() => {
  const COLUMNS = ["Backlog", "Істелу керек", "Істеліп жатыр", "Бітті"];
  const DEFAULT_TASKS = [
    { title: "Жанр бойынша сүзгі", column: 0 },
    { title: "Кітапты брондау", column: 0 },
    { title: "Кітап іздеу формасы", column: 1 },
    { title: "Пікірлерді XSS-тен қорғау", column: 2 },
    { title: "Тіркелу және кіру", column: 3 }
  ];
  const copyDefaults = () => DEFAULT_TASKS.map((t) => ({ ...t }));
  let tasks = store.get("lib_tasks", copyDefaults());

  function button(label, onClick, secondary) {
    const element = document.createElement("button");
    element.type = "button";
    element.textContent = label;
    if (secondary) element.className = "secondary";
    element.addEventListener("click", onClick);
    return element;
  }

  function save() {
    store.set("lib_tasks", tasks);
    render();
  }

  function taskCard(task) {
    const card = document.createElement("div");
    card.className = "task";
    const title = document.createElement("div");
    title.textContent = task.title;
    card.append(title);
    if (task.column > 0) card.append(button("← Артқа", () => { task.column--; save(); }, true));
    if (task.column < COLUMNS.length - 1) card.append(button("Келесі →", () => { task.column++; save(); }));
    card.append(button("✕", () => { tasks = tasks.filter((t) => t !== task); save(); }, true));
    return card;
  }

  function render() {
    $("#board").replaceChildren(...COLUMNS.map((name, index) => {
      const column = document.createElement("div");
      column.className = "column";
      const items = tasks.filter((t) => t.column === index);
      const heading = document.createElement("h3");
      heading.textContent = `${name} (${items.length})`;
      column.append(heading, ...items.map(taskCard));
      return column;
    }));
  }

  $("#taskForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const title = $("#taskTitle").value.trim();
    if (!title) return;
    tasks.push({ title, column: 0 });
    $("#taskTitle").value = "";
    save();
  });

  $("#resetBoard").addEventListener("click", () => { tasks = copyDefaults(); save(); });

  render();
})();
