# VRM concept app

An app-style concept site for VRM (Virtual Relationship Manager). No build step. Open `index.html`, or host it as static files.

## Pages
Left navigation, no page scroll on desktop:
1. **Vision**: one page, eleven slides. Text on the left, one live white-clay 3D isometric world on the right. Slide 1 shows the whole vision and the problem (four teams message Asha in one hour). From slide 3 the camera zooms into one part of the world and an inside view opens over it, each with its own animation and interaction:
   - **The memory**: one live Customer 360 profile for Asha, split into Fact, Said and Inferred, with her timeline.
   - **The moments**: all 29 moments across eight life stages, with a family filter and the channel for each.
   - **Four moments up close**: auto-debit switched off (a pilot call), premium due, a surrender-calculator signal, and a bereavement that goes to a person. Click a tab to hold on one.
   - **Inside the brain**: four gates in order (can we, should we, how, then what) with a token passing through, including one case held at gate one and one that ends at a human.
   - **After the call**: the call result and disposition become a task for the next owner with a context packet, ready for an agent to pick up later.
   - **When she asks**: an inbound WhatsApp chat where she can ask anything, with a product offer and an advisor invite, each only with consent.
   - **It learns, people hold the dial**: a moment by customer type by channel policy cube, the learning loop, autonomy dials and kill switches (click them).
   - **The path**: VSM, VEM and VRM by how many of the 29 moments are live, with what must be true first and five shared foundations.
   - **The decision**: one pilot to approve.
   Prev, Pause and Next are identical round buttons. Interacting inside a view holds the slide. `#/story` still works and lands here.
2. **How it works**: seven animated data flows (auto-debit off, new policy, renewal, complaint, unreachable, birthday, same-day clash). Four bands: Sense, Decide, Act, Learn. A policy gateway gates every send, one arbiter picks a single voice per customer, and every decision leaves a record. Autonomy switch (Shadow, Suggest, Act), Auto/Step playback, 0.5x/1x/2x speed, and keyboard control (arrows, space).
3. **Features**: the complete feature list (74 capabilities, tagged by phase), searchable.
4. **Impact**: a guesstimate model with sliders. Every input is an assumption.
5. **Roadmap**: three phases, building blocks and the decisions needed to start.

Clean light theme with HDFC Life navy and blue. One fixed colour per channel (voice, WhatsApp, SMS, email, push, human, alert) is used on every page.

## Files
`index.html`, `styles.css`, `data.js`, `iso.js`, `flows.js`, `panels.js` (moments data and the inside-view engine), `panels-a.js`, `panels-b.js`, `panels-c.js` (the inside views), `story.js`, `pages.js`, `app.js`.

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
Keyboard navigable. If the system asks for reduced motion, the Vision page stays alive in a calm form (fades and drawing routes, no zoom or bobbing) and a small button switches full motion on. Vision: Left and Right arrow keys and the Space bar move between slides. On a phone the diagram pans to each chapter by itself and can be swiped, and the inside views stack in one column.
