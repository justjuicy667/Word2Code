// QUICK DIRECTORY: add a category by adding one object. No other file needs to change.
// id: short key | name: label | stack: default tech | rules: extra instructions injected into the prompt
window.CATEGORIES = [
  { id: "web",      name: "Web app / website",      stack: "HTML + CSS + vanilla JS, single folder, no build step",
    rules: "Mobile-first responsive layout. Works on GitHub Pages. No external dependencies unless a CDN is essential." },
  { id: "pwa",      name: "Offline app (PWA)",      stack: "HTML + JS + service worker + manifest.json + localStorage/IndexedDB",
    rules: "Must work fully offline after first load and be installable on a phone home screen." },
  { id: "calc",     name: "Calculator / field tool", stack: "HTML + vanilla JS, single file",
    rules: "Large touch-friendly inputs, unit selector (metric/imperial), show the formula used, validate inputs, work offline." },
  { id: "map",      name: "Map / geospatial",       stack: "Leaflet or MapLibre via CDN, GeoJSON data",
    rules: "Accept CSV/GeoJSON import, let the user save points locally, export results." },
  { id: "data",     name: "Data / spreadsheet",     stack: "Python (pandas, openpyxl) or JS (SheetJS)",
    rules: "Read from CSV/XLSX input, write a clean output file, handle missing values, include a sample input file." },
  { id: "script",   name: "Script / automation",    stack: "Python 3 standard library where possible",
    rules: "Single file, argparse CLI, clear errors, a --dry-run flag for anything that changes files." },
  { id: "api",      name: "API / backend",          stack: "Node.js + Express or Python + FastAPI",
    rules: "Input validation, error handling, .env for secrets, a README section with curl examples." },
  { id: "bot",      name: "Bot (Discord/Telegram/etc.)", stack: "Node.js or Python with the official SDK",
    rules: "Token via environment variable, never hard-coded. Include setup steps for creating the bot token." },
  { id: "game",     name: "Game",                   stack: "HTML5 canvas + vanilla JS",
    rules: "Single file, keyboard and touch controls, a game loop using requestAnimationFrame, score saved locally." },
  { id: "ext",      name: "Browser extension",      stack: "Manifest V3, vanilla JS",
    rules: "Minimal permissions, include manifest.json, popup UI and load-unpacked instructions." },
  { id: "cli",      name: "Command-line tool",      stack: "Python or Node.js",
    rules: "Subcommands, --help text, exit codes, and a short usage section in the README." },
  { id: "github",   name: "GitHub setup (Actions/Pages/README)", stack: "YAML workflows, Markdown",
    rules: "Provide the exact file paths (e.g. .github/workflows/deploy.yml) and step-by-step enable instructions." },
  { id: "other",    name: "Other / not sure",       stack: "Choose the simplest stack that works",
    rules: "State your stack choice and why in one line before the code." }
];

window.PLATFORMS = [
  { id: "ghpages", name: "GitHub Pages (static)", note: "Must run as static files with relative paths only; no server code." },
  { id: "github",  name: "GitHub repo (any)",     note: "Include README.md, .gitignore and a LICENSE suggestion." },
  { id: "local",   name: "Run locally",           note: "Include exact run commands for Windows, macOS and Linux." },
  { id: "phone",   name: "Phone / tablet browser",note: "Touch-first UI, viewport meta tag, no hover-only controls." },
  { id: "any",     name: "Anywhere",              note: "Keep it portable and dependency-light." }
];
