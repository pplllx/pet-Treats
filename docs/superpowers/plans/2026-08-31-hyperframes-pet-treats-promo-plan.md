# 星翰宠食 HyperFrames 宣传视频 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and render a 24-second offline HyperFrames brand promo for 星翰宠食 using the existing local pet-treat photography and the approved six-scene storyboard.

**Architecture:** Create an isolated composition project under `projects/xinghan-pet-treats-promo-video/`. `index.html` is the HyperFrames root composition; all scene markup, literal palette values, CSS, and one synchronously registered GSAP timeline live in that file. Local assets are copied into the project so preview and render do not depend on the website or external network.

**Tech Stack:** HTML5, CSS3, GSAP as provided by HyperFrames, HyperFrames CLI 0.8.x, local JPG assets, Node.js 22+, FFmpeg.

**Spec:** `docs/superpowers/specs/2026-08-30-hyperframes-pet-treats-promo-design.md`

## Global Constraints

- Canvas is 1920 × 1080, 16:9, with total duration 24 seconds.
- Use palette `#F5F1E8`, `#E7E0D2`, `#18251F`, `#2F5A47`, `#A65A58`, and `#DCE8DB`.
- Use `Noto Serif SC` for statement headlines and `Noto Sans SC` for supporting information.
- Use local assets only; do not embed the supplied reference video or add a CDN dependency.
- Every scene has an entrance animation and every scene boundary has a CSS transition; no pre-transition exit tweens.
- Do not use `Math.random()`, `Date.now()`, asynchronous timeline construction, or infinite repeats.
- Keep the design restrained and legible: no cartoon elements, neon palette, or invented customer data.

---

### Task 1: Scaffold the video project and visual identity

**Files:**
- Create: `projects/xinghan-pet-treats-promo-video/DESIGN.md`
- Create: `projects/xinghan-pet-treats-promo-video/index.html`
- Create: `projects/xinghan-pet-treats-promo-video/assets/` with the existing local JPGs
- Create: `projects/xinghan-pet-treats-promo-video/renders/.gitkeep`

**Interfaces:**
- Consumes: existing root assets `assets/*.jpg`.
- Produces: a HyperFrames-ready project directory and a `DESIGN.md` whose colors, fonts, and anti-patterns match the approved spec.

- [ ] **Step 1: Copy only the required local images**

  Copy `hero-moss-paw.jpg`, `chicken-breast.jpg`, `chicken-pumpkin.jpg`, `freeze-dried-chicken.jpg`, `freeze-dried-salmon.jpg`, `dental-seaweed-stick.jpg`, `dental-chew-ring.jpg`, `training-chicken-bites.jpg`, and `training-cheese-pumpkin.jpg` into the project `assets/` directory. Verify all nine files are present and readable.

- [ ] **Step 2: Write the visual identity file**

  Add `DESIGN.md` with the approved warm editorial identity, literal palette, serif/sans register split, 16:9 format, local asset rule, and the explicit prohibition on neon, cartoon, and generic web UI treatment.

- [ ] **Step 3: Add the root composition shell**

  Write an HTML root with `<div data-composition-id="xinghan-pet-treats-promo" data-start="0" data-duration="24" data-width="1920" data-height="1080">`, a `scene-stack` wrapper, six scene placeholders, and an inline GSAP script that registers `window.__timelines["xinghan-pet-treats-promo"]` as a paused timeline. Keep the composition visible as a static end-state before adding motion.

- [ ] **Step 4: Run a shell-level asset and structure check**

  Run:

  ```bash
  find projects/xinghan-pet-treats-promo-video/assets -type f -name '*.jpg' | wc -l
  rg -n 'data-composition-id|data-duration|data-track-index|__timelines' projects/xinghan-pet-treats-promo-video/index.html
  ```

  Expected: `9` images; the root composition attributes and timeline registration are present.

- [ ] **Step 5: Commit the scaffold**

  ```bash
  git add projects/xinghan-pet-treats-promo-video
  git commit -m "feat: scaffold Xinghan HyperFrames promo project"
  ```

### Task 2: Build the six-scene end-state layout

**Files:**
- Modify: `projects/xinghan-pet-treats-promo-video/index.html`

**Interfaces:**
- Consumes: Task 1 root composition and local assets.
- Produces: six fully styled scenes with no animation dependency for layout review.

- [ ] **Step 1: Build the brand opening scene**

  Add a split layout with a large serif statement, a small brand lockup, a muted editorial label, a right-side `hero-moss-paw.jpg` panel, and one forest-green promise chip. Use flex-based `.scene-content` that fills the scene with padding; decorative rules and glows may be absolute, but content containers may not be.

- [ ] **Step 2: Build the ingredient and process scenes**

  Add the chicken preparation scene using `chicken-breast.jpg` and `chicken-pumpkin.jpg`, then a process scene using `freeze-dried-chicken.jpg` and `freeze-dried-salmon.jpg`. Each scene needs a clear title, two visual focal points, an information card, and an accent rule.

- [ ] **Step 3: Build the product matrix scene**

  Add four unequal editorial cards for 鸡肉、冻干、洁齿、训练奖励. Include the actual product names and prices from the website, but keep labels large enough for video readability and apply `font-variant-numeric: tabular-nums` to numeric labels.

- [ ] **Step 4: Build the featured product and CTA scenes**

  Use `chicken-breast.jpg` and `freeze-dried-chicken.jpg` for the featured reveal with three concise selling-point badges. Finish with the 星翰宠食 lockup, “每一口，都值得认真对待” and “好原料，做好每一口” as the final CTA.

- [ ] **Step 5: Check the static composition in the browser viewport**

  Run the HyperFrames preview from the project directory and inspect at 1920×1080. Fix any text clipping, accidental overlap, or low contrast before adding motion.

- [ ] **Step 6: Commit the static layout**

  ```bash
  git add projects/xinghan-pet-treats-promo-video/index.html
  git commit -m "feat: add Xinghan promo scene layouts"
  ```

### Task 3: Add deterministic motion and scene transitions

**Files:**
- Modify: `projects/xinghan-pet-treats-promo-video/index.html`

**Interfaces:**
- Consumes: Task 2 scene selectors and end-state geometry.
- Produces: a paused, synchronously registered 24-second timeline with varied entrances, ambient motion, and CSS-only transitions.

- [ ] **Step 1: Add scene entrance choreography**

  Use `gsap.from()` for every foreground element in each scene, with the first animation offset by 0.1–0.3 seconds. Vary direction and easing: left/right movement, scale, opacity-only, and letter-spacing. Use `power3.out`, `sine.out`, `expo.out`, and `back.out(1.1)` intentionally without repeating one ease for every element.

- [ ] **Step 2: Add one ambient motion per scene**

  Apply a slow, finite image scale push, drift, or rule pulse to each scene’s background treatment. Use CSS classes and transforms rather than layout properties. Do not use `repeat: -1`; set finite repeat counts that fit each scene’s duration.

- [ ] **Step 3: Add CSS transition overlays**

  Add six scene transition overlays in the root: gentle blur/crossfade between related scenes, a warm light-leak overlay for the product-matrix shift, and a slower crossfade into the CTA. Ensure transition elements are present at their scene boundaries and that outgoing scenes have no opacity-to-zero exit tween before a transition.

- [ ] **Step 4: Add final-scene closure**

  Allow only the last scene to use a gentle fade toward the warm background during the final 0.6 seconds. Keep all other scene content fully visible until its transition.

- [ ] **Step 5: Commit the animation pass**

  ```bash
  git add projects/xinghan-pet-treats-promo-video/index.html
  git commit -m "feat: animate Xinghan promo timeline"
  ```

### Task 4: Validate, inspect, and render the deliverables

**Files:**
- Modify: `projects/xinghan-pet-treats-promo-video/index.html` if validation finds issues.
- Create: `projects/xinghan-pet-treats-promo-video/renders/xinghan-pet-treats-promo.mp4`
- Create: `projects/xinghan-pet-treats-promo-video/validation/` reports and snapshots

**Interfaces:**
- Consumes: finished composition and local assets.
- Produces: linted, inspected, rendered MP4 and a reproducible validation record.

- [ ] **Step 1: Run lint and validation**

  From `projects/xinghan-pet-treats-promo-video/`, run:

  ```bash
  npx hyperframes lint --json
  npx hyperframes validate --json
  ```

  Expected: no errors. Fix missing timing attributes, contrast warnings, or invalid timeline registration before continuing.

- [ ] **Step 2: Run visual inspection**

  ```bash
  npx hyperframes inspect --json --samples 15
  node /Users/pengpenglu/.codex/plugins/cache/openai-curated/hyperframes/11c74d6b/skills/hyperframes/scripts/animation-map.mjs . --out validation/anim-map
  ```

  Review all overflow, collision, invisible, offscreen, and paced-fast flags. Adjust CSS padding, max-width, or tween timing and rerun until intentional issues are the only remaining findings.

- [ ] **Step 3: Render a review MP4**

  ```bash
  npx hyperframes render --output renders/xinghan-pet-treats-promo-review.mp4 --quality standard --fps 30
  ```

  Verify the file exists, has non-zero size, and can be opened by the system media inspector.

- [ ] **Step 4: Render the final MP4**

  ```bash
  npx hyperframes render --output renders/xinghan-pet-treats-promo.mp4 --quality high --fps 30
  ```

- [ ] **Step 5: Run repository hygiene checks**

  ```bash
  git diff --check
  git status --short
  ```

  Keep source, assets, and final MP4; do not commit transient `.hyperframes/` cache files or temporary downloads.

- [ ] **Step 6: Commit the verified deliverable**

  ```bash
  git add projects/xinghan-pet-treats-promo-video/index.html projects/xinghan-pet-treats-promo-video/DESIGN.md projects/xinghan-pet-treats-promo-video/assets projects/xinghan-pet-treats-promo-video/renders/xinghan-pet-treats-promo.mp4
  git commit -m "feat: render Xinghan pet treats promo video"
  ```
