# Jam Seed

A tiny game jam prompt generator. Hit **Randomize** to get a theme and an indie-sized game genre.

- **Words / Phrases toggle**: single-word themes ("Lantern") or short phrases ("A Mysterious Voice").
  Phrase mode mixes about 1,300 hand-picked phrases with template-generated ones ("The Witch's Recipe", "Beneath the Static").
- **Lock** the theme or genre to reroll only the other one.
- **Copy** the prompt or **Share** a link that reopens the same roll.
- Keyboard: `Space` randomize · `M` words/phrases · `T` / `G` lock theme/genre.

It's plain HTML, CSS and JS with no build step.

## Deploy to GitHub Pages

```sh
git init
git add .
git commit -m "Jam Seed"
git branch -M main
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

Then on GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `(root)`**.
The site will be live at `https://<you>.github.io/<repo>/` within a minute or two.

## Editing the lists

Everything lives in `data.js`:

| List | Format |
| --- | --- |
| `WORDS_RAW` | whitespace-separated words (lowercase is fine; they're title-cased automatically) |
| `PHRASES_RAW` | one phrase per line |
| `PHRASE_PARTS` | building blocks for generated phrases |
| `GENRES` | `Name|Short description`, one per line |

Duplicates and blank lines are removed automatically.
