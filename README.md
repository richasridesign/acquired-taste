# Acquired Taste

Nobody's born with taste. You pick it up one call at a time.

A daily craft drill for designers. Each day you get 10 pairs of small UI snippets. Two versions, one detail differs. Pick the better one, say why in a line, then see the marks: the spacing, the contrast, the principle behind it.

- 30 well-known design principles: Gestalt, hierarchy and layout, typography, colour and contrast, usability heuristics, UX laws, words and actions, and Dieter Rams.
- Each principle comes back in new contexts and at harder levels, so you learn to spot it, not remember a picture.
- Everyone gets the same 10 pairs each day (3 Easy, 4 Medium, 3 Hard). Pairs rotate through the whole pool before any comes back.
- The marks are measured from the rendered snippet, so the numbers are real: gaps in pixels, contrast ratios, characters per line, edges, counts.
- No sign-in. Streak and progress stay in your browser.

## Run it

Static files, no build step.

```bash
python3 -m http.server 5177
```

Then open http://localhost:5177.

## How it's built

- `pairs.js`: the first pair of each principle, with the principle's text.
- `pairs-more.js`: more pairs per principle, in other contexts and levels.
- `marks.js`: measures the snippets and draws the crit-style annotations.
- `app.js`: screens, the daily rotation, streak and the share image.
- `styles.css`: the app's own look. Snippets render in a shadow root, so their styles stay separate.

## Deploy

Netlify publishes the repository root from `main` (see `netlify.toml`).
