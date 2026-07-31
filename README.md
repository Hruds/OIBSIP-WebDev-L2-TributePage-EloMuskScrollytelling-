# "The Builder" — Elon Musk Scrollytelling Tribute
### Oasis InfoByte Summer Internship Program (OIBSIP WebDev Level 2 Task 2)

![The Builder Web App Preview](preview.png)

A scroll-driven, cinematic web experience paying tribute to the visionary technology and career milestones of Elon Musk (Zip2, PayPal, Tesla, SpaceX, Starlink, Neuralink).

---

## 🌟 Features & Scene Breakdown

### 🚀 0. Hero Section
- **Dynamic Typewriter Title**: Smooth typing animation rendering key themes ("THE BUILDER", "ELON MUSK TRIBUTE", "INNOVATING THE FUTURE").
- **Real Elon Musk Portrait Badge**: Circular founder badge with an electric cyan pulse ring.
- **Interactive Starfield Canvas**: Particle physics starfield rendered on HTML5 canvas.
- **Scroll Chevron**: Visual prompt guiding the user into the scrollytelling timeline.

### 💳 1. Scene 1 — Origin & PayPal (1999–2002)
- **Glassmorphism Credit Card UI**: 3D payment card component sliding into position upon scroll.
- **Scrubbed Progress Bar**: Direct scroll-linked scale animation showing transaction transit.
- **SVG Morphing Checkmark**: Vector `stroke-dashoffset` animation drawing success state at 90% scroll progress.
- **Milestone Cards**: Staggered HUD cards highlighting Zip2, X.com, PayPal merger, and the $1.5B eBay exit.

### ⚡ 2. Scene 2 — Tesla Speedway (2004–Present)
- **Red Tesla Model S/3 Cutout Vehicle**: Pure 32-bit transparent PNG car cutout facing right (`->`).
- **Driver POV Road Motion**: High-speed road line dashed track scrubbed backwards (`backgroundPositionX: -2200px`).
- **Headlight Lightbeam**: Glowing cyan LED lightbeam projecting forward from the right headlights.
- **Speed Lines Scrub**: Speed streak overlay scaling up and intensifying with scroll speed.
- **Sound Barrier Dissolve Beat**: Car scales, blurs (`filter: blur(10px)`), and fades out at top speed.
- **Milestone HUD**: Staggered callouts for Roadster (2008), Model S (2012), Model 3 (2017), Autopilot/FSD (2020), and Cybertruck (2023).

### 🌌 3. Scene 3 — SpaceX Rocket Launch (2002–Beyond)
- **Transparent Starship Rocket Cutout**: Metallic SpaceX Starship standing tall on launch pad.
- **Ignition Flame & Screen Shake**: Multi-layer flickering engine flame combined with camera jitter effect on ignition.
- **HTML5 Canvas Engine Smoke**: Real-time smoke particle generator emitting from rocket engine nozzles.
- **Scrubbed Liftoff (`y: -130vh`)**: Vertical rocket ascent through atmosphere into low Earth orbit.
- **Real-Time Telemetry Gauge**: Live altitude reader counter updating in KM alongside altitude progress bar.
- **Altitude Milestones**: Falcon 1 (2008), First Reusable Booster Landing (2015), Crew Dragon Demo-2 (2020), and Starship System.

### 🌌 4. Scene 4 — Beyond & Founder Spotlight
- **Elon Musk Founder Card**: High-resolution portrait photograph card alongside pull quote highlight (*"When something is important enough, you do it even if the odds are not in your favor."*) and achievement metrics.
- **Interactive Constellations Canvas**: Dynamic node-graph star field with connecting vector lines.
- **Continuing Ecosystem Grid**: Interactive glassmorphism cards for Starlink, Neuralink, xAI, Optimus, and The Boring Company.

---

## 🛠️ Technology Stack

- **HTML5 & CSS3**: Semantic layout, CSS Custom Properties, Glassmorphism, CSS Gradients, Micro-animations.
- **JavaScript (ES6+)**: Modular application logic and background pixel transparency extraction.
- **GSAP 3 & ScrollTrigger**: Core scrollytelling engine with scrub-based timeline pinning (`scrub: 1`, `pin: true`).
- **Lenis 1.1**: Butter-smooth momentum wheel scrolling engine.
- **Canvas Confetti**: Visual celebration on financial checkout completion.

---

## 💻 How to Run Locally

1. Clone or download the repository files.
2. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari).
3. Alternatively, launch a lightweight local server (e.g. `npx serve` or Python `python -m http.server 8000`).
