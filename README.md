# 2 Heart Animations — Simple & Modern Heart Experiences

A pair of standalone heart animation projects — each a single HTML page with its own CSS and JavaScript file. Both render a pulsing red heart on a near-black background, but diverge completely in complexity: the Simple variant is a minimal continuous animation with cursor interactivity, while the Modern variant adds an intro screen, background particles, multi-color switching, and click-burst effects. Neither requires a server, a build step, or any external libraries beyond a browser.

---

## What This Repository Contains

Two independent, self-contained animation experiments:

1. **Simple Heart Animation** — A stripped-down pulsing heart, auto-spawning floating emoji hearts, and cursor particle trails. Starts immediately on page load.
2. **Modern Heart Animation** — An animated intro splash screen, background ambient particles, a triple-combined CSS animation on the main heart (pulse + beat glow + slow rotation), multi-color theme switching, click-burst hearts, and a message display system.

---

## Simple Heart Animation

### What It Does

The page opens on a `#050505` full-viewport background with `cursor: crosshair`. A single large red heart sits centered on screen, pulsing continuously. Moving the mouse leaves a trail of sparkle particles. Hearts float up from the bottom of the page automatically every 200ms.

### The Heart Shape

The heart is a single `<div class="heart">` — a 120×120px square rotated 45 degrees with `background: #ff2d55` and `box-shadow: 0 0 60px rgba(255,45,85,0.9)`. The two rounded lobes are created with `::before` and `::after` pseudo-elements — each also 120×120px with `border-radius: 50%`, the first offset `top: -60px` (upper lobe) and the second `left: -60px` (left lobe). This is the standard CSS heart construction technique using one square and two circles.

### Pulse Animation

`@keyframes pulse` cycles `scale(1) → scale(1.15) → scale(1)` on a 1.4-second `ease-in-out` loop — applied as part of the `transform` chain so the `rotate(45deg)` and `translate(-50%, -50%)` positioning are preserved throughout.

### Auto-Floating Hearts

`setInterval` fires every 200ms and creates a `<div class="floating-heart">` containing `❤` text. Each heart gets a random `left` (0 to `window.innerWidth`), a random `font-size` (10–50px), and a fixed `bottom: -20px` start. They run `@keyframes float`: `translateY(0) scale(1) opacity:1` → `translateY(-180px) scale(2) opacity:0` over 4 seconds with `linear` timing and `forwards` fill. A `setTimeout(4000ms)` then removes each element from the DOM.

### Cursor Particle Trail

Every `mousemove` event spawns 3 `.particle` divs at the cursor coordinates. Each particle is 20×20px with `background: #ff2d55`, a glow `box-shadow`, and `clip-path: polygon(50% 15%, 80% 0%, 100% 25%, 50% 100%, 0% 30%, 10% 0%)` — a star/sparkle shape. Each particle runs `element.animate()` (the Web Animations API): translating by a random `±25px` on both X and Y with `opacity: 1 → 0` over 600ms `ease-out`. A `setTimeout(600ms)` removes each particle.

---

## Modern Heart Animation

### What It Does

The page opens with a full-viewport intro screen (`position: fixed; z-index: 1000`) on the same `#050505` background. Three elements animate in sequentially using `@keyframes fadeInUp` (`opacity: 0, translateY(30px)` → `opacity: 1, translateY(0)`): the title "INSANE HEART" at 0.5s delay, a subtitle at 1s, and a "START EXPERIENCE" button at 1.5s. Clicking the button fades the intro screen out, spawns 30 ambient background particles, shows a brief instruction message, and starts the heart loop.

### The Heart — Three Combined Animations

The Modern heart carries the same CSS shape as the Simple version but runs three animations simultaneously:

1. **`pulse 1.4s infinite ease-in-out`** — `scale(1) → scale(1.15) → scale(1)`, same as Simple.
2. **`beat 1.2s infinite ease-in-out`** — modulates the `box-shadow` between a standard glow (`0 0 60px rgba(255,45,85,.9), 0 0 120px rgba(255,45,85,.5)`) and an expanded burst (`0 0 80px ..., 0 0 150px ..., 0 0 200px ...`) at 25% and 75% of the cycle. This creates a double-pulse glow pattern within each heartbeat.
3. **`rotate 20s infinite linear`** — slowly rotates the entire heart from `rotate(45deg)` to `rotate(405deg)` (one full turn) over 20 seconds. Because the heart is already at 45deg, this is invisible as a rotation — it appears to simply spin in place like a top.

The `::before` and `::after` lobes each add their own `box-shadow: 0 0 30px rgba(255,45,85,.8)` glow, extending the perceived size of the heart's light aura.

### Background Ambient Particles

After clicking Start, `createBackgroundParticles()` generates 30 `.bg-particle` divs and appends them to `document.body`. Each is a circle (`border-radius: 50%`) with:
- random `width` / `height` (5–15px)
- random `top` and `left` (0–100vw / 0–100vh)
- random `opacity` (0.1–0.4)
- `background: rgba(255,45,85,0.2)` — a faint red tint

They run `@keyframes bgFloat` — `translateY(100vh) translateX(0)` → `translateY(-100px) translateX(100px)` — at random durations (10–30s) and random delays (0–5s). This creates a slow, continuous upward drift of pink-tinted bubbles that fills the entire background.

### Multi-Color System

Eight colors are stored in the `colors` array: `#ff2d55`, `#ff4757`, `#ff3838`, `#ff9f1a`, `#ffaf40`, `#32ff7e`, `#18dcff`, `#7d5fff`. A `currentColorIndex` variable tracks the active color.

Clicking **Change Color** increments `currentColorIndex` modulo 8, then:
- Sets `heart.style.background` to the new color.
- Sets `heart.style.boxShadow` to the new color at 90% and 50% opacity.
- Dynamically creates a `<style>` tag and appends it to `<head>` with CSS targeting `heart::before` and `heart::after` — setting their `background` and `box-shadow` to the new color. This is the only way to update pseudo-element styles from JavaScript without a CSS variable.
- Calls `showMessage()` to display the hex code.
- Cursor particles and floating hearts also pick from the full `colors` array at random.

### Cursor Particle Trail

Same architecture as Simple — 3 particles per `mousemove` event, 600ms Web Animations API fade. The key difference: particle background and box-shadow use `colors[currentColorIndex]`, so particles always match the current heart color.

### Click-Burst Hearts

Every `click` event on `document` spawns 15 floating-heart divs at the cursor position. Each gets: random `font-size` (15–40px), a random color from the `colors` array, and a random `float` animation duration (1–3s). They all fade out and are removed after 3 seconds.

### Message Display System

`showMessage(text, duration)` sets the `#message` element's `textContent` and `opacity: 1`. After `duration` ms (default 3000), it sets `opacity: 0`. The element has a CSS `transition: opacity 0.5s` so it fades smoothly. It is styled as a centered pill at `bottom: 80px` with `backdrop-filter: blur(5px)` — it appears above the controls row without obstructing the heart.

### Auto-Floating Hearts

Starts via `window.addEventListener('load', startHeartAnimation)`. Fires every 200ms from a `setInterval` — same behavior as Simple but with a narrower random font-size range (10–30px) and color drawn randomly from the 8-color array. Each floating heart also sets a `--direction` CSS custom property (±1) though it is not consumed by the current animation.

### Window Resize Cleanup

`window.addEventListener('resize', ...)` removes any floating-heart elements whose `bottom` value is below 0 — preventing off-screen element accumulation during viewport changes.

---

## Key Differences Between the Two Variants

| Feature | Simple | Modern |
|---|---|---|
| Intro splash screen | None — starts immediately | Yes — 3-step staggered `fadeInUp` entrance |
| Main heart animations | 1 (`pulse`) | 3 (`pulse` + `beat` + `rotate`) |
| Heart glow | Single box-shadow | Dual-radius, dual-pulse beat animation |
| Background particles | None | 30 ambient `bgFloat` circles |
| Color switching | Fixed `#ff2d55` | 8-color palette, runtime button switching |
| Cursor particles | Fixed red | Tracks current active color |
| Click interaction | None | 15-heart burst at click position |
| Message system | None | Fadeable instruction/status overlay |
| Floating heart colors | Fixed red | Random from 8-color palette |
| Floating heart size | 10–50px | 10–30px |
| Controls | None | "Change Color" button |

---

## Tech Stack

| Technology | Role |
|---|---|
| HTML5 | Minimal markup — single heart div + controls + message element (Modern); body + heart div only (Simple) |
| CSS3 | Heart shape via `::before` / `::after` pseudo-elements, `@keyframes pulse`, `float`, `fadeInUp` (Modern also: `beat`, `rotate`, `bgFloat`), glassmorphism controls and message pill (Modern) |
| JavaScript (Vanilla) | `setInterval` for floating hearts, `mousemove` event + Web Animations API (`element.animate()`) for cursor particles, `click` event for burst (Modern), dynamic `<style>` injection for pseudo-element color update (Modern), `window resize` cleanup (Modern) |

---

## Project Structure

```
2_Heart_Animations/
│
├── Simple Heart Animation/
│   ├── index.html     # Minimal markup — body with .heart div only; style.css and script.js references
│   ├── style.css      # body (dark bg, overflow hidden, crosshair cursor), .heart (120px square, rotate 45deg, #ff2d55, box-shadow glow, pulse animation), .heart::before + ::after (60px offset circles for lobes), @keyframes pulse (scale 1→1.15→1, 1.4s), .floating-heart (absolute positioned, float 4s linear forwards), @keyframes float (translateY 0→-180px, scale 1→2, opacity fade), .particle (20px circle, clip-path star shape, box-shadow glow)
│   └── script.js      # setInterval(200ms) — creates .floating-heart with random left + font-size, appends to body, setTimeout(4000ms) removes; mousemove handler — spawns 3 .particle divs at cursor XY, each runs element.animate([{transform:translate(0,0),opacity:1},{...random ±25px,opacity:0}], {duration:600,easing:'ease-out'}), setTimeout(600ms) removes
│
├── Modern Heart Animation/
│   ├── index.html     # Intro screen (.intro-screen with h1.intro-title + p.intro-subtitle + button#startBtn), .heart div, .controls div with #changeColorBtn, #message div; style.css and script.js references
│   ├── style.css      # .intro-screen (fixed full-viewport, flex center, z-index 1000), .intro-title + .intro-subtitle + .start-btn (opacity:0 translateY(30px) → fadeInUp at staggered delays 0.5/1/1.5s), .heart (pulse 1.4s + beat 1.2s + rotate 20s combined), @keyframes beat (box-shadow modulation at 0/25/50/75/100%), @keyframes rotate (rotate 45deg→405deg, 20s linear), .heart::before + ::after (lobe circles with own box-shadow glow), .floating-heart (absolute, float 4s), @keyframes float (translateY + scale + rotate 360deg + opacity), .particle (clip-path star, colored box-shadow), .bg-particle (border-radius 50%, @keyframes bgFloat translateY 100vh→-100px), .controls (fixed bottom 20px, flex gap), .control-btn (glassmorphism pill, hover background-rgba), .message (fixed bottom 80px, centered pill, backdrop-filter blur, opacity transition 0.5s), @keyframes fadeInUp
│   └── script.js      # colors[8] array + currentColorIndex; createBackgroundParticles() — generates 30 .bg-particle divs with random size/position/opacity/duration/delay; startBtn click — fades intro (opacity:0 + pointerEvents:none, setTimeout display:none), calls createBackgroundParticles(), calls showMessage(); startHeartAnimation() via window load — setInterval(200ms) creates colored floating hearts; mousemove — 3 particles per event using currentColorIndex color, element.animate() 600ms; click on document — 15-heart burst at cursor with random colors + durations; changeColorBtn click — increments index, sets heart background + boxShadow inline, creates dynamic <style> tag for ::before/::after color, calls showMessage(hex); showMessage(text, duration) — sets textContent + opacity:1, setTimeout opacity:0; window resize — removes floating hearts with bottom < 0
│
└── README.md
```

---

## How to Run

1. Clone the repository:
   ```bash
   git clone https://github.com/tripathipawan/2_Heart_Animations.git
   ```
2. Open either variant directly in a browser — no server, no npm, no build step required:
   ```bash
   # Simple version — starts immediately
   open "2_Heart_Animations/Simple Heart  Animation/index.html"
   
   # Modern version — click START EXPERIENCE to begin
   open "2_Heart_Animations/Modern Heart Animation/index.html"
   ```

---

## Repository

[https://github.com/tripathipawan/2_Heart_Animations](https://github.com/tripathipawan/2_Heart_Animations)
