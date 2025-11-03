# LeetMetric

A small static site with `index.html`, `index.js`, and `style.css`.

Quick start
1. Open `index.html` in your browser (no build step required).

How to share on GitHub

1. Initialize a local git repo (already done if you ran the included script):

   git init
   git branch -M main
   git add .
   git commit -m "Initial commit"

2. Create a remote repository on GitHub (via the website or `gh repo create`) and then push:

   git remote add origin https://github.com/<your-username>/<repo>.git
   git push -u origin main

Optionally, to host on GitHub Pages:

1. In GitHub repo settings, under Pages, set the branch to `main` (or `gh-pages`) and root `/`.
2. Or use the `gh` CLI: `gh repo create --public --source=. --push` and enable pages.

If you want, I can create the remote repo for you if you have the `gh` CLI authenticated locally — say the word and I'll push it.

---
Files in this repo:
- `index.html` — main page
- `index.js` — JS logic
- `style.css` — styles

