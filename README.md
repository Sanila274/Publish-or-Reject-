# Publish or Reject

A peer-review game. You are a reviewer for a set of (fictional) scientific journals. Read each manuscript (abstract, methods, figures, tables, results and conclusion), check the data, and stamp it **PUBLISHED** or **REJECTED**. Get it wrong and the game shows the right answer and exactly why.

> **Disclaimer:** every paper, author, journal, institution, product, place, dataset and number in this game is invented. Some papers are inspired by famous real-world mistakes and statistical traps, but none describes a real study. Nothing here is medical, financial or scientific advice.

## Features

- **165 hypothetical papers** (15 per desk) across 11 journal desks: Medicine; Mathematics; Economics & Business; Basic Sciences (Biology & Chemistry); Physics; Literature, Politics & Sociology; Psychology & Neuroscience; Environment & Climate; Computer Science & AI; Nutrition & Sports Science; and a Statistics "boss level" desk. Plus a Mixed desk with 10 random papers.
- About a third of the papers are sound and should be published. The rest hide real tricks: relative vs absolute risk, p-hacking, subgroup fishing, regression to the mean, Simpson's paradox, base-rate neglect, survivorship bias, confounding, truncated and dual axes, cherry-picked windows, impossible means (GRIM), too-perfect data, pseudoreplication, data leakage, overfitting, conclusions that contradict the paper's own tables, and more.
- 55 of the papers (5 per desk) are harder cases tagged `level: 'hard'` internally: longer, more ambiguous claims, sound papers with cautious or vague conclusions, and flaws hidden in supplements (circular analysis, healthy adherer effect, publication bias, benchmark contamination, regression to the mean and more). The tag is not shown in the game yet; it is there for future easy / medium / hard levels.
- Real charts drawn in SVG with hover tooltips and a data-table view: bar (grouped or stacked, with overlay line), line (error bars, highlighted windows, reference lines), scatter (fits, log axis, reference lines, ROC / calibration / Bland–Altman / funnel plots), forest plots, heatmaps, box and strip plots, flow cytometry dot plots with gates, Kaplan–Meier survival curves with numbers at risk, volcano plots, western blots, and tables.
- Disclaimer right after login, a briefing before each desk, a How to Play page, a Reviewer's Handbook, and a personal statistics page.
- Stamp animation: blue **PUBLISHED**, red **REJECTED**.
- Light and dark mode. English and Chinese (中文).
- No build step and no dependencies: plain HTML, CSS and JavaScript. Progress is saved in the browser (localStorage).

## Play

Open `index.html` in a browser, or serve the folder with any static host (for example GitHub Pages: Settings → Pages → Deploy from branch → `main` / root).

Keyboard: **P** = publish, **R** = reject, **Enter** = next manuscript.

## Project layout

```
index.html            entry page
css/style.css         theme (light/dark), layout, stamp animation
js/i18n.js            interface text in English and Chinese
js/charts.js          tiny SVG chart renderer
js/app.js             game logic and screens
js/data/*.js          papers, one file per desk (categories.js holds desks + handbook);
                      hard-*.js hold the harder papers for each desk
js/zh-auto.js         machine translations of paper text (generated)
tools/translate.js    regenerates js/zh-auto.js
```

## Adding papers

Papers are written in English only. Add an entry to the right file in `js/data/` (copy an existing one: `verdict` is `'publish'` or `'reject'`, and `flaw` / `explain` power the answer screen; add `level: 'hard'` for a hard case). New files must also be listed in `index.html` and in `tools/translate.js`. Then run:

```
node tools/translate.js
```

This machine-translates any new text into Chinese and appends it to `js/zh-auto.js`. Existing translations are kept, so you can hand-edit that file, or add fixes to the `OVERRIDES` list in the tool.
