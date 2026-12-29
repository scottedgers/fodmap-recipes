# Low-FODMAP Recipe Finder

A static site of vegetarian and vegan recipes (all egg-free). You can filter them by ingredient, by FODMAP phase, by meal and by cuisine, and scale any recipe from 1 to 4 serves.

## Files
- `recipes.js`: the recipes. Every recipe serves 2 at its base quantities.
- `fodmap.js`: approximate low-FODMAP limits per serve, plus notes for each ingredient. The site works out each recipe's phase from these limits, so adding or changing a recipe doesn't need any manual tagging.
- `app.js`, `index.html`, `style.css`: the page itself.

## Filters
- **Elimination**: shows only recipes where every ingredient is at or below its low-FODMAP serve.
- **Personalised**: you tick the FODMAP groups you tolerate. Recipes that contain only those groups are shown as well.
- **Everything**: shows every recipe, including the reintroduction ones.

All filters are saved in the URL, so you can share a link to a filtered list or to a single recipe.

## Running locally
Open `index.html` in a browser. No build step is needed.

Portion limits are approximate. Check the Monash University FODMAP app for current figures. This site is a guide, not medical advice.
