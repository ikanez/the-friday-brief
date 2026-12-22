# The Friday Brief

A browser-based leadership simulation set at Tepi, a fictional company in Kuala Lumpur. Follow a career from senior analyst to CTO across 14 episodes, each spanning four simulated weeks.

## Play locally

Open `dist/index.html` in a browser, or run this command from the repository root and visit [localhost](http://127.0.0.1:8080/).

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

The game needs no build step, server-side application or API keys. For static hosting, serve the contents of `dist/` from the site root.

Progress, notes and replay branches stay in browser storage on the current origin. Export the journal before clearing browser data. A journal contains private notes and isn't a restorable save file.

## Game structure

- `game.js`, `index.html` and `style.css` handle navigation, local saves and presentation.
- `story.js`, `weeks.js` and `timeline.js` connect the decisions and their consequences.
- `feedback.js`, `practice.js`, `coaching.js` and `debrief.js` provide decision ratings, coaching and practice.
- `library.js` and `lessons.js` contain the cast, learning resources and episode lessons.
- `principles.js` and `leadership.js` map decisions to seven skills and generate the final assessment and 90-day development plan.

Each episode counts equally towards the overall score. Executive practice covers only the last four episodes. The assessment is a learning exercise based on fictional decisions and has not been validated for employment decisions.
