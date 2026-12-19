# Words2Code

Describe what you want in plain words. Get a build prompt, or generated code, that works on GitHub and other platforms.

## Workflow

1. **Project:** pick or create a project from the dropdown at the top. Everything below is saved to that project automatically.
2. **Describe:** choose a category and where it will run (both dropdowns), then type what you want.
3. **Build prompt:** produces a structured prompt you can paste into any coding software. Works offline.
4. **Generate:** sends the prompt to the AI provider you picked under API settings (free options included, no Anthropic account needed). Needs internet. The code streams in as it is written, and **Stop** ends it early (the partial code is kept). The **Live preview** card shows the page building as the files arrive.
5. **Refine (optional):** describe a change and it updates the output, keeping the earlier conversation.
6. **Save:** *Save version* keeps a snapshot inside the project. *Download files (.zip)* turns the output into real files ready to upload to GitHub. *Export* backs up projects as JSON.

## Free generation (no Anthropic needed)

Open **API settings**, pick a provider, paste its key. All three free options need only a free account, no payment:

| Provider | Get a key | Notes |
|---|---|---|
| **Groq** (default) | console.groq.com > API Keys | Fast. No credit card. Small free limits, so very large apps may be cut off or refused. |
| **Google Gemini** | aistudio.google.com > Get API key | Allows longer answers. Free limits are tight and change often. Google may use free-tier requests to improve its products. |
| **OpenRouter** (free models) | openrouter.ai | Models ending in `:free`. About 50 requests a day unless you buy credits. |

- Each provider remembers its own key and settings. Keys stay in your browser and are never exported.
- Free limits and model names change. If you see a "rate limit" or "too large" message, wait a minute, shorten the request, lower **Max length of the answer**, or switch provider.
- **Custom** works with any service that has an OpenAI-style chat address, such as a model server you run yourself.
- **Anthropic Claude** is still in the list as an optional paid choice. Nothing requires it.
- You can also skip all of this: **Build prompt**, copy it, and paste it into any chat tool.

## Live preview

- Shows any generated web page (HTML) as it is being written. If the code uses separate `style.css` or `app.js` files, they are combined into the page automatically.
- Controls: Phone / Tablet / Wide width, Reload, Full screen (Esc to exit), pick which HTML file when there are several, and **Download page** for one self-contained `.html` file.
- Turn off "Update the preview while code is being written" if the flicker bothers you. The preview still renders when generation finishes.
- Runtime errors in the generated page appear in a red banner under the controls.
- It runs in a locked-down sandbox, so generated code cannot touch your projects or API key. Saved data inside the preview is temporary, and camera, location and some outside sites are blocked. Only HTML can be previewed. Python, Node and similar code can't run here.
- Saved projects keep their preview offline, but pages that load things from the internet (fonts, CDN libraries) won't load those parts offline.

## Run it

- **Locally:** open `index.html` in a browser. It works offline with no setup.
- **GitHub Pages:** push every file in this folder to a repo, then Settings > Pages > deploy from the `main` branch, root folder.
- **Install as an app:** once hosted on GitHub Pages (https), use the browser's "Add to Home Screen" or "Install". After the first load the app opens offline.

## Offline

- All files are cached by `sw.js` on first visit (hosted version only).
- Offline you can: create projects, edit, build prompts, save versions, export, import, download .md and .zip.
- Offline you cannot: Generate or Refine. Those buttons disable themselves and the badge shows Offline.
- **When you change any file, edit `VERSION` at the top of `sw.js`** (for example `w2c-v3`). Otherwise returning users keep seeing the cached old copy.

## Where your work is stored

- Projects live in your browser's local storage on that device. They are not synced between devices.
- Use **Export this / Export all** to back up or move to another device, then **Import** there.
- Your API key is stored separately and is never included in exports.
- Clearing browser data deletes projects. Export first.

## Files

| File | Purpose |
|---|---|
| `index.html` | The app: projects, prompt builder, generate, refine, versions, exports |
| `categories.js` | Category and platform directory. Add a category by adding one object. |
| `sw.js` | Offline cache |
| `manifest.webmanifest` | Lets the app be installed |
| `icon.svg`, `icon-192.png`, `icon-512.png` | App icons |
| `README.md` | This file |

## Categories

| ID | Category | Default stack |
|---|---|---|
| `web` | Web app / website | HTML, CSS, vanilla JS |
| `pwa` | Offline app (PWA) | Service worker, manifest, localStorage |
| `calc` | Calculator / field tool | Single-file HTML + JS |
| `map` | Map / geospatial | Leaflet / MapLibre, GeoJSON |
| `data` | Data / spreadsheet | Python pandas / SheetJS |
| `script` | Script / automation | Python 3 stdlib |
| `api` | API / backend | Node Express / FastAPI |
| `bot` | Bot | Official SDK, token in env |
| `game` | Game | HTML5 canvas |
| `ext` | Browser extension | Manifest V3 |
| `cli` | Command-line tool | Python or Node |
| `github` | GitHub setup | Actions YAML, Pages, README |
| `other` | Other / not sure | Simplest that works |

## Add a category

Open `categories.js` and add:

```js
{ id: "mytype", name: "My type", stack: "What to use", rules: "Extra instructions for the code generator." }
```

Then bump `VERSION` in `sw.js`.
