# VRM concept app

An app-style concept site for VRM (Virtual Relationship Manager). No build step. Open `index.html`, or host it as static files.

## Pages
Left navigation, no page scroll on desktop:
1. **Vision**: one page. Text on the left, one live white-clay 3D isometric world on the right. Slide 1 shows the whole vision (pick a moment and watch signal, decide, act, remember). Each following slide zooms the camera to its own scene in the same world, takes away everything that slide does not need, and names every object that stays. Asha, shown as a person avatar, is the running customer: the problem (four teams message her in one hour), the live picture (Customer 360), the decision (whom, how, what), the specialists (each one a trigger plus a playbook), the people, the learning loop (contacted vs control group), her year, and how to start. A key under the diagram shows the layer in view. Prev, Pause and Next are identical round buttons. Autoplays after the intro. `#/story` still works and lands here.
2. **How it works**: seven animated data flows (auto-debit off, new policy, renewal, complaint, unreachable, birthday, same-day clash). Four bands: Sense, Decide, Act, Learn. A policy gateway gates every send, one arbiter picks a single voice per customer, and every decision leaves a record. Autonomy switch (Shadow, Suggest, Act), Auto/Step playback, 0.5x/1x/2x speed, and keyboard control (arrows, space).
3. **Features**: the complete feature list (72 features, tagged by phase), searchable.
4. **Impact**: a guesstimate model with sliders. Every input is an assumption.
5. **Roadmap**: three phases, building blocks and the decisions needed to start.

Clean light theme with HDFC Life navy and blue. One fixed colour per channel (voice, WhatsApp, SMS, email, push, human, alert) is used on every page.

## Files
`index.html`, `styles.css`, `data.js`, `iso.js`, `flows.js`, `story.js`, `pages.js`, `app.js`.

## Logo
Put the official HDFC Life logo at `assets/hdfc-life-logo.png` (a PNG with a transparent background works best, roughly 400 px wide). Until then the page shows a plain text wordmark.

## Host on GitHub Pages
1. Push these files to the root of the repository's `main` branch (include the `.nojekyll` file).
2. In Settings > Pages, choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
3. After a minute the site is live at `https://<your-username>.github.io/<repository>/`.

This is an internal concept draft that uses an HDFC Life name and illustrative figures. A public repository means a public page. Check with the right people before making it public.

## Where the numbers come from
- Public anchors (13th-month persistency, expense ratio, new business, lives insured) are cited on the Impact page.
- Everything else (save rates, costs per contact, cohort rates) is illustrative. Replace each with a measured value after the pilot.
- Rules shown (consent, do-not-disturb, quiet hours, approved templates) are generic real-world constraints, not claims about HDFC Life's actual systems.

## Accessibility
Keyboard navigable. If the system asks for reduced motion, the Vision page stays alive in a calm form (fades and drawing routes, no zoom or bobbing) and a small button switches full motion on. Vision: Left and Right arrow keys and the Space bar move between slides. On a phone the diagram pans to each chapter by itself and can be swiped.
