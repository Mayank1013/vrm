# VRM concept app

An app-style concept site for VRM (Virtual Relationship Manager). No build step. Open `index.html`, or host it as static files.

## Pages
Left navigation, no page scroll on desktop:
1. **Vision**: one page, ten slides, moved by hand (Prev, Next, arrow keys). Text on the left, one white-clay 3D isometric world on the right. Slide 1 shows the whole vision; each later slide shows one part of it. Zooming is by hand, Prezi-style: press Zoom in (or click the picture) and the world scales up into the inside view, slowly; Zoom out (or Esc, Prev, Next) comes back. Nothing zooms on its own. Every object in the world carries an icon, and each slide keeps only what it needs, to keep the visual, thinking and memory load low. The running example is a made-up customer, Madhuri Dixit. Change the name in the files if you prefer another.
   - **The problem**: four teams message Madhuri in one hour.
   - **The memory**: one live Customer 360 profile, split into Fact, Said and Inferred, with a timeline. She checks her surrender value three times in five days on the policy portal; VRM updates the profile and decides on a friendly call.
   - **The moments**: all 34 moments across eight life stages, with a family filter. Behaviour signals (what a customer does on MyAccount or the app) are highlighted.
   - **Inside the brain**: four gates in order (can we, should we, how, then what), with three scenarios: the surrender-value signal, the auto-debit pilot, and an offer held because a complaint is open.
   - **After the call**: one example, start to finish. The result becomes a task for the senior service desk with a context packet, ready for an agent later.
   - **When a customer asks**: three inbound WhatsApp asks side by side, each with what VRM reads, checks and does.
   - **It learns**: the learning loop, and autonomy dials (Suggest, Approve, Auto) with a pause for every moment. Complaint cases are locked to people.
   - **The path**: VSM, VEM and VRM as three rows, each with what must be true first and the moments that go live, plus five shared foundations.
   - **The whole picture**: the full world, running a few lifecycle scenarios, with links to How it works and the Roadmap.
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
