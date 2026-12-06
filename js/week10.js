// 10-апта: деплой статусы және конвейер анимациясы.
(() => {
  const info = window.BUILD_INFO;
  const deployed = info.commit !== "local";

  $("#buildInfo").textContent = deployed
    ? `✅ GitHub Actions жариялаған. Commit: ${info.commit.slice(0, 7)} · Іске қосу №${info.run} · ${info.date}`
    : "💻 Жергілікті нұсқа (әлі деплой жасалмаған).";

  if (deployed && info.repo) {
    const link = document.createElement("a");
    link.href = `https://github.com/${info.repo}/actions`;
    link.target = "_blank";
    link.rel = "noopener";
    const image = document.createElement("img");
    image.src = `https://github.com/${info.repo}/actions/workflows/deploy.yml/badge.svg`;
    image.alt = "Деплой статусы (GitHub Actions)";
    link.append(image);
    $("#badge").append(link);
  }

  const messages = [
    "Өзгеріс main тармағына жіберілді",
    "Репозиторий коды жүктелді",
    "JavaScript синтаксисі тексерілді",
    "Сайт файлдары артефактке жиналды",
    "GitHub Pages-ке жарияланды"
  ];

  $("#runPipeline").addEventListener("click", async (event) => {
    const button = event.currentTarget;
    const steps = document.querySelectorAll(".step");
    const log = $("#pipelineLog");
    button.disabled = true;
    steps.forEach((s) => (s.className = "step"));
    log.textContent = "СИМУЛЯЦИЯ\n";
    for (let i = 0; i < steps.length; i++) {
      steps[i].className = "step running";
      await new Promise((resolve) => setTimeout(resolve, 700));
      steps[i].className = "step done";
      log.textContent += `✔ ${messages[i]}\n`;
    }
    button.disabled = false;
  });
})();
