# VRM vision site

Static site. No build step. Files: `index.html`, `styles.css`, `diagram.js`, `main.js`.

## Host on GitHub Pages
1. Create a new repository on GitHub (for example `vrm-vision`).
2. Upload these four files to the repository root (Add file > Upload files), then commit.
3. Go to Settings > Pages. Under Build and deployment, choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
4. After a minute the site is live at `https://<your-username>.github.io/vrm-vision/`.

Note: this is an internal concept draft. A public repository means a public page. Use a private repository (needs a plan that supports private Pages) or keep it local if the content should not be public.

## Edit the numbers
The impact guesstimates are in `index.html` under the `#impact` section (`data-to` values and the labelled assumptions). Replace them with measured values after the pilot.

## Notes
- The diagram is generated in `diagram.js`. Scenarios (debit, policy, bday, complaint) are in the `SC` object.
- Respects `prefers-reduced-motion`: shows the final state without animation.
