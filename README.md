# Шағын онлайн-кітапхана: 10–15 апта зертханалық стенді

Таза HTML, CSS, JavaScript. Компьютерде көру үшін `index.html` файлын екі рет басып ашыңыз.

## GitHub-қа жүктеп, тегін сайт ретінде ашу (5 қадам)

1. **Репозиторий ашу.** github.com → **New repository** → атауы `library-lab` → **Public** → **Create repository**.
2. **Pages баптау.** **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. **Файлдарды жүктеу.** Архивті ашыңыз. **Code** бетінде **uploading an existing file** сілтемесін басып, `index.html`, `README.md`, `css`, `js` дегендерді сүйреп апарыңыз → **Commit changes**.
4. **Workflow қосу.** **Add file → Create new file** → атауына `.github/workflows/deploy.yml` деп толық жазыңыз → `deploy.yml` мазмұнын көшіріп қойыңыз → **Commit changes**.
   (`.github` жасырын папка болғандықтан, сүйреп жүктегенде түсіп қалуы мүмкін.)
5. **Сайтты ашу.** **Actions** вкладкасында жасыл ✅ күтіңіз. Сілтеме: `https://СІЗДІҢ-ЛОГИН.github.io/library-lab/`

Тармақ атауы `main` болуы керек. Қызыл ❌ шықса, сол іске қосуды ашып, қате жазылған қадамды қараңыз.
Қадам 2 орындалмай тұрып workflow іске қосылса: **Actions → CI/CD - GitHub Pages → Run workflow**.
