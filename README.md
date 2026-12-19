# VRM concept app

An app-style concept site for VRM (Virtual Relationship Manager). No build step. Open `index.html`, or host it as static files.

## Pages
Left navigation, no page scroll on desktop:
1. **Vision**: the idea and an animated isometric diagram of how VRM works.
2. **How it works**: seven animated data flows (auto-debit off, new policy, renewal, complaint, unreachable, birthday, same-day clash). Four bands: Sense, Decide, Act, Learn. A policy gateway gates every send, one arbiter picks a single voice per customer, and every decision leaves a record. Autonomy switch (Shadow, Suggest, Act), Auto/Step playback, 0.5x/1x/2x speed, and keyboard control (arrows, space).
3. **Playground**: change a customer and the rules and see what VRM decides and why. A second mode runs the same rules over 1,000 synthetic customers.
4. **Story**: nine short chapters that sell the idea. It opens with one brain behind every customer conversation, then follows the problem, the live picture, the decision, the specialists, the people, the learning loop, one customer's year, and how to start. Autoplays, with controls.
5. **Features**: the complete feature list (72 features, tagged by phase), searchable.
6. **Impact**: a guesstimate model with sliders. Every input is an assumption.
7. **Roadmap**: three phases, building blocks and the decisions needed to start.

Clean light theme with HDFC Life navy and blue. One fixed colour per channel (voice, WhatsApp, SMS, email, push, human, alert) is used on every page.

## Files
`index.html`, `styles.css`, `data.js`, `iso.js`, `flows.js`, `playground.js`, `story.js`, `pages.js`, `app.js`.

## Logo
Put the official HDFC Life logo at `assets/hdfc-life-logo.png` (a PNG with a transparent background works best, roughly 400 px wide). Until then the page shows a plain text wordmark.

## Host on GitHub Pages
1. Push these files to the root of the repository's `main` branch (include the `.nojekyll` file).
2. In Settings > Pages, choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
3. After a minute the site is live at `https://<your-username>.github.io/<repository>/`.

This is an internal concept draft that uses an HDFC Life name and illustrative figures. A public repository means a public page. Check with the right people before making it public.

## Where the numbers come from
- Public anchors (13th-month persistency, expense ratio, new business, lives insured) are cited on the Vision and Impact pages.
- Everything else (save rates, costs per contact, cohort rates, rules in the playground) is illustrative. Replace each with a measured value after the pilot.
- Rules shown (consent, do-not-disturb, quiet hours, approved templates) are generic real-world constraints, not claims about HDFC Life's actual systems.

## Accessibility
Keyboard navigable. Respects `prefers-reduced-motion`. Story: Left and Right arrow keys move between moments.
