# Happy 20th, Youssef — A Production

A one-page birthday site for Youssef Mokhtar, built like a film shoot: a clapperboard hero, a screenplay-style act structure, a filmography of his real projects, a Nolan trivia round, and a closing message.

## Before you publish — 2 things to change

1. **Your name.** Open `index.html`, search for `[Your Name]`, and replace it with your actual name (it's in the sign-off at the end of the Epilogue section).
2. **The photo.** `assets/cousins.jpg` is the photo you uploaded. Swap in a different image any time by replacing that file (keep the filename, or update the `src` in `index.html`).

Everything else — the short film link, the "Are You Ok?" link, the FSU Football credit, the trivia questions, the birthday message — is already filled in with his real details. Feel free to edit any of the copy directly in `index.html`; it's plain text in the HTML, no build step required.

## Deploying to GitHub Pages

1. Create a new repository on GitHub (public repos get free Pages hosting).
2. Upload these three files — `index.html`, `style.css`, `script.js` — and the `assets` folder, keeping the same structure.
   - Easiest way: on the repo page, click **Add file → Upload files**, then drag in everything (make sure `assets/cousins.jpg` ends up inside a folder called `assets`).
3. Go to **Settings → Pages** in the repo.
4. Under **Build and deployment**, set **Source** to "Deploy from a branch," branch `main`, folder `/ (root)`. Save.
5. GitHub will give you a live URL after a minute or two, usually:
   `https://<your-username>.github.io/<repo-name>/`

That's it — no build tools, no dependencies. It's plain HTML/CSS/JS.

## Previewing locally before you deploy

Double-clicking `index.html` works in most browsers, but if the fonts or layout look off, serve it locally instead:

```
cd youssef-birthday
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## What's inside

- `index.html` — page structure and all copy
- `style.css` — the whole visual design (color/type tokens are at the top of the file)
- `script.js` — clapperboard interaction, scroll reveals, and the trivia quiz logic
- `assets/cousins.jpg` — the photo

No frameworks, no npm install — just open and go.
