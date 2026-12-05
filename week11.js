// 11-апта: тіркелу, кіру, SHA-256 хэш және жабық бөлме.
(() => {
  let users = store.get("lib_users", []);
  let currentUser = null; // бет жаңарса, қайта кіру керек

  async function sha256(text) {
    const buffer = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function randomSalt() {
    return [...crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function renderUsers() {
    const table = $("#usersTable");
    table.replaceChildren();
    users.forEach((user) => {
      const row = table.insertRow();
      [user.login, user.salt, user.hash].forEach((value) => (row.insertCell().textContent = value));
      row.cells[2].className = "hash";
    });
    if (!users.length) {
      const cell = table.insertRow().insertCell();
      cell.colSpan = 3;
      cell.textContent = "Әзірге қолданушы жоқ";
    }
  }

  function closeRoom() {
    currentUser = null;
    $("#room").hidden = true;
    $("#roomMsg").textContent = "";
  }

  async function register(login, password) {
    if (users.some((u) => u.login === login)) return "Бұл логин бос емес";
    const salt = randomSalt();
    users.push({ login, salt, hash: await sha256(salt + password) });
    store.set("lib_users", users);
    renderUsers();
    return null;
  }

  $("#authForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const message = $("#authMsg");
    const login = $("#login").value.trim();
    const password = $("#password").value;
    if (!window.crypto?.subtle) return say(message, "Сайтты HTTPS арқылы немесе файл ретінде ашыңыз", false);
    if (login.length < 3) return say(message, "Логин кемінде 3 таңба болсын", false);

    if (event.submitter?.value === "register") {
      const error = await register(login, password);
      if (error) return say(message, error, false);
      say(message, "Тіркелдіңіз! Енді «Кіру» басыңыз.", true);
    } else {
      const user = users.find((u) => u.login === login);
      if (!user || (await sha256(user.salt + password)) !== user.hash) {
        closeRoom();
        return say(message, "Логин немесе пароль қате", false);
      }
      currentUser = login;
      $("#password").value = "";
      $("#roomMsg").textContent = "";
      say(message, `Жүйеге кірдіңіз: ${login}`, true);
    }
  });

  $("#openRoom").addEventListener("click", () => {
    if (!currentUser) return say($("#roomMsg"), "⛔ Алдымен жүйеге кіріңіз!", false);
    $("#roomUser").textContent = currentUser;
    $("#room").hidden = false;
    say($("#roomMsg"), "✅ Рұқсат берілді", true);
  });

  $("#logout").addEventListener("click", () => {
    closeRoom();
    say($("#authMsg"), "Жүйеден шықтыңыз", true);
  });

  $("#clearUsers").addEventListener("click", () => {
    users = [];
    store.set("lib_users", users);
    closeRoom();
    renderUsers();
    $("#authMsg").textContent = "";
  });

  renderUsers();
})();
