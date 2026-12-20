# VRM concept app

An app-style concept site for VRM (Virtual Relationship Manager). Vision only, for brainstorming. No build step. Open `index.html`, or host it as static files.

## Pages
Left navigation, no page scroll on desktop. Two pages:

1. **Vision**: seven slides, moved by hand. One primary button does the whole walk: Zoom in, then Zoom out, then Next (Start the story on the first slide). Prev, the arrow keys and Esc also work. The picture can be clicked to zoom in too. Nothing zooms or changes slides on its own. Text on the left is short bullets or a timeline, never a paragraph. One white-clay 3D isometric world on the right.
   - **Slide 1, the vision**: the whole world, with a clickable Moment library cabinet that opens the second page.
   - **The moment**: one customer behaviour, read as a signal. A day-by-day timeline.
   - **The memory**: one live Customer 360 profile, split into Fact, Said and Inferred.
   - **Inside the brain**: four questions in order (can we, should we, how, then what), with three scenarios.
   - **After the call**: the result, and the CRM agent that VRM starts to create the task and update the case in the CRM (from an approved list of changes, each one logged). Then what it teaches the next decision, and the control a person keeps.
   - **When a customer asks**: three inbound WhatsApp asks, each with what VRM reads, checks and does.
   - **The whole picture**: the full world running, and a button to the second page.
   The world has a CRM agent (a sub-agent) and the CRM it works in. Each running scenario ends with the CRM agent updating the case.
   Data travels as a slow line that draws itself. There are no moving dots.
   The running example is a made-up customer, Madhuri Dixit (illustrative figures only).
2. **Moments and path**: one screen. Three stage cards (VSM, VEM, VRM) filter 34 moments, grouped by life stage. Each moment shows the channels it reaches by. Pick a moment to see its stage and what it needs to go live. Esc clears the filter. VSM is two moments (Welcome calling, Auto-debit off), run as a pilot of about 1,000 cases with a control group.

Clean light theme with HDFC Life navy and blue. One fixed colour per channel (voice, WhatsApp, SMS, email, push, human desk, alert).

## Files
`index.html`, `styles.css`, `data.js`, `art.js`, `iso.js` (the 3D world), `panels.js` (moments data and the inside-view engine), `panels-a.js`, `panels-b.js` (the inside views), `story.js` (the slides), `moments.js` (the second page), `app.js`.

## Logo
Put the official HDFC Life logo at `assets/hdfc-life-logo.png` (a PNG with a transparent background works best, roughly 400 px wide). Until then the page shows a plain text wordmark.

## Host on GitHub Pages
1. Push these files to the root of the repository's `main` branch (include the `.nojekyll` file).
2. In Settings > Pages, choose "Deploy from a branch", branch `main`, folder `/ (root)`, and save.
3. After a minute the site is live at `https://<your-username>.github.io/<repository>/`.

This is an internal concept draft that uses an HDFC Life name and illustrative figures. A public repository means a public page. Check with the right people before making it public.

## Accessibility
Keyboard navigable. If the system asks for reduced motion, the Vision page stays alive in a calm form (fades and drawing routes, no zoom or bobbing). Left and Right arrow keys move between slides, Esc zooms out, and Space pauses the animation inside a slide. On a phone the world is wider than the screen and can be swiped, and the inside views stack in one column.
