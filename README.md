# VRM concept app

An app-style concept site for VRM (Virtual Relationship Manager). No build step. Open `index.html`, or host it as static files.

## Pages
Left navigation, no page scroll on desktop:
1. **Vision**: one page, nine slides, moved by hand. One primary button does the whole walk: it reads Zoom in, then Zoom out, then Next (and Start the story on the first slide). Prev, the arrow keys and Esc also work. Text on the left, one white-clay 3D isometric world on the right. Slide 1 shows the whole vision and a small See it run row (four behaviour scenarios); each later slide follows Madhuri from the moment to the end. Zooming is by hand and Prezi-style: the picture itself can also be clicked to zoom in. Nothing zooms on its own. Every page is reachable from the first and last slide through the quiet Browse row under the picture (Moment library, How it works, Features, Impact, Roadmap). The running example is a made-up customer, Madhuri Dixit. Change the name in the files if you prefer another.
   - **The moment**: she opens her surrender value page three times in five days. What she does, what it may mean, and the first move for five behaviours.
   - **The memory**: one live Customer 360 profile, split into Fact, Said and Inferred, with a timeline.
   - **Inside the brain**: four gates in order (can we, should we, how, then what), with three scenarios: the surrender-value signal, the auto-debit pilot, and an offer held because a complaint is open.
   - **After the call**: one example, start to finish. The result becomes a task for the senior service desk with a context packet. The result also teaches the next decision, and people can pause any moment.
   - **When a customer asks**: three inbound WhatsApp asks side by side, each with what VRM reads, checks and does.
   - **The moment library**: all 34 moments across eight life stages, with a family filter. Pick any moment to see its stage (VSM, VEM or VRM) and what it needs to go live. Behaviour signals are highlighted. It can also be opened from the first and last slide.
   - **The path**: VSM, VEM and VRM as three rows, each with the moments that go live in it. What each stage takes is on the Roadmap page.
   - **The whole picture**: the full world, running a few lifecycle scenarios, with links to How it works and the other pages.
   The pictures inside the views (people, the portal screen, small spot drawings) are drawn in `art.js`. Icons are from Lucide (ISC licence).
2. **How it works**: seven animated data flows (auto-debit off, new policy, renewal, complaint, unreachable, birthday, same-day clash). Four bands: Sense, Decide, Act, Learn. A policy gateway gates every send, one arbiter picks a single voice per customer, and every decision leaves a record. Autonomy switch (Shadow, Suggest, Act), Auto/Step playback, 0.5x/1x/2x speed, and keyboard control (arrows, space).
3. **Features**: the complete feature list (74 capabilities, tagged by phase), searchable.
4. **Impact**: a guesstimate model with sliders. Every input is an assumption.
5. **Roadmap**: three phases, building blocks and the decisions needed to start.

Clean light theme with HDFC Life navy and blue. One fixed colour per channel (voice, WhatsApp, SMS, email, push, human, alert) is used on every page.

## Files
`index.html`, `styles.css`, `data.js`, `art.js`, `iso.js`, `flows.js`, `panels.js` (moments data and the inside-view engine), `panels-a.js`, `panels-b.js`, `panels-c.js` (the inside views), `story.js`, `pages.js`, `app.js`.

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
Keyboard navigable. If the system asks for reduced motion, the Vision page stays alive in a calm form (fades and drawing routes, no zoom or bobbing) and a small button switches full motion on. Vision: Left and Right arrow keys move between slides, Esc zooms out, and Space pauses the animation inside a slide. On a phone the diagram pans to each chapter by itself and can be swiped, and the inside views stack in one column.
