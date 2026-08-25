# The Kitchen Heat Lab

React Native / Expo project. Built step by step, one screen at a time.

## Current status: Step 4 — Home Screen image swapped to clean final version

Screens so far:

- `src/screens/WelcomeScreen.js` — unchanged. Displays
  `assets/welcome-screen-reference.jpg` exactly as provided (aspect-fit,
  no crop) with a functional "Get Started" button overlay.
- `src/screens/HomeMenuScreen.js` — now displays
  `assets/home-screen-reference.png` — the new clean, status-bar-free
  final approved image (replaces the old .jpg, which is removed).
  Displayed exactly as provided (aspect-fit, no crop, nothing redrawn).
  Three invisible `Pressable` overlays sit over the three existing
  ">" arrows, re-calibrated for this image's proportions:
  - Card 1 (Cooking Problem) → `CookingProblemScreen`
  - Card 2 (Authentic Recipes) → `AuthenticRecipesScreen`
  - Card 3 (Ingredients → Recipe) → `IngredientsRecipeScreen`
- `src/screens/CookingProblemScreen.js` — placeholder.
- `src/screens/AuthenticRecipesScreen.js` — placeholder with Back button.
- `src/screens/IngredientsRecipeScreen.js` — placeholder with Back button.

Both reference images are verified byte-identical to the originally
uploaded files — nothing recreated or modified.

## Navigation

```
WelcomeScreen
  -> (Get Started) -> HomeMenuScreen ("Screen2")
      -> (tap Cooking Problem arrow)       -> CookingProblemScreen
      -> (tap Authentic Recipes arrow)     -> AuthenticRecipesScreen
      -> (tap Ingredients -> Recipe arrow) -> IngredientsRecipeScreen
```

## Run it

Not run/built in this environment (no network access here), but it's
a complete, ready-to-run Expo app. On your machine:

```bash
npm install
npx expo start
```

Then scan the QR code with Expo Go (iOS/Android), or press `i` / `a`
for a simulator.

## Note on arrow hit-zone accuracy

The three arrow tap-zones on the Home Screen are positioned using
percentage estimates against the reference image's own proportions —
not pixel-measured against a live render. They were re-calibrated when
the Home Screen image changed in this step. If any feel off-target
once tested on-device, they can be nudged via the `ARROW_HIT_AREAS`
array in `HomeMenuScreen.js`.

## Next steps

The three destination screens are placeholders — send their real
requirements whenever you're ready and they'll be built out in this
same project.
