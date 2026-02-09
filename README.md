# Valentine 2026 ❤️

A single-page Valentine’s proposal site: one question, a big “Ja” button, and a “Nej” button that’s hard to click.

## Tech stack

- **React 18** – UI and state (one page, modal, moving “Nej” button, celebration effects).
- **CSS** – All styling: layout, Valentine theme, responsive design, animations. No CSS framework.
- **Vite** – Build tool and dev server (fast HMR, ES modules).
- **canvas-confetti** – Confetti burst when “Ja” is pressed (see [canvas-confetti](https://www.npmjs.com/package/canvas-confetti)).

Everything is in this repo: no backend, no extra runtimes.

## What’s in the project

| Path | Purpose |
|------|--------|
| `index.html` | Entry HTML; mounts the React app. |
| `src/main.jsx` | React root; renders `<App />` and imports global CSS. |
| `src/App.jsx` | Main page: question text, “Ja” / “Nej” buttons, modal on “Ja”. |
| `src/App.css` | Page and component styles (Valentine theme, responsive, animations). |
| `src/index.css` | Global reset and base styles. |
| `vite.config.js` | Vite config with the React plugin. |
| `package.json` | Dependencies (React, React DOM, canvas-confetti) and dev dependencies (Vite, @vitejs/plugin-react). |

## Features

1. **Question**  
   Text: *“Hej Ellinor, vill du bli min valentine 2026 och livet ut?”*

2. **“Ja” button**  
   Large, prominent. On click it opens a celebration modal with: *“Förväntade mig inget annat”* and a “Stäng” button. **Celebration animations:** continuous confetti (canvas-confetti) from both sides and from the center; 40 hearts bursting outward from the modal; 24 sparkles; overlay pulse; modal bounce-in and gentle wiggle; message text bounce; emoji line pop and spin; “Stäng” button pop-in.

3. **“Nej” button**  
   Small. On **desktop**: hover moves it to a random position. On **mobile**: the button runs away when your finger gets close (document `touchmove`/`touchstart`), and a direct touch on the button triggers `preventDefault` + move so the tap doesn’t register. Same “impossible to click” effect on touch devices.

4. **Valentine theme**  
   Red/rose/pink palette, soft gradient background, floating heart decorations.

5. **Responsive**  
   Layout and typography use `clamp()` and relative units so it works well on mobile and desktop.

## How to run

**Prerequisites:** Node.js (e.g. 18+) and npm.

```bash
# Install dependencies
npm install

# Start dev server (e.g. http://localhost:5173)
npm run dev

# Build for production (output in dist/)
npm run build

# Preview production build locally
npm run preview
```

On mobile, open the dev server URL from your phone (same Wi‑Fi) or deploy the `dist/` folder to any static host.

## Deploy to Vercel

### Option A: Deploy with GitHub (recommended)

1. Push your code to GitHub (you already have the repo).
2. Go to [vercel.com](https://vercel.com) and sign in (use “Continue with GitHub” if you like).
3. Click **Add New… → Project**.
4. Import your **valentine-req** repository.
5. Vercel will detect Vite and set:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   Leave these as-is and click **Deploy**.
6. After the build finishes, you’ll get a URL like `valentine-req-xxx.vercel.app`. Share that with Ellinor.

Later pushes to your main branch will trigger new deployments automatically.

### Option B: Deploy with Vercel CLI

1. Install the CLI and log in:
   ```bash
   npm i -g vercel
   vercel login
   ```
2. From the project folder, run:
   ```bash
   cd /path/to/valentine-req
   vercel
   ```
3. Follow the prompts (link to an existing Vercel project or create a new one). When asked for settings, use the defaults.
4. Your site will be built and you’ll get a live URL.

No extra config is required: the project uses Vite’s default build and output directory, which Vercel supports out of the box.

## License

Private / personal use.
