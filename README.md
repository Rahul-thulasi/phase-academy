# PHASE Academy — Redesigned Institutional Website

A modern, responsive, college-style educational institution website built for **PHASE Academy (PHASE Institute for Science)**—a specialised tuition centre for **Higher Secondary (+1 & +2) Science students** that also offers **Engineering & NEET entrance coaching**.

Live reference: [phaseacademy.github.io](https://phaseacademy.github.io/)  
Official Instagram: [@phase_scienceacademy](https://www.instagram.com/phase_scienceacademy/) · [@phase_kmr](https://www.instagram.com/phase_kmr/)

---

## Key Features

- **Institutional Sticky Header & Navigation** — Crisp logo, active section scrollspy highlighting, dropdown navigation, smooth scrolling, and animated mobile hamburger drawer.
- **Full-Width Cinematic Hero Slideshow** — Genuine PHASE Academy photographs with crossfade transitions, subtle motion, arrows, dots, touch swipe support, and factual campus strip.
- **About PHASE Academy** — Institutional background, teaching philosophy, student-paced methodology, plus separate **Vision**, **Mission**, and **Core Values** cards.
- **Academic Programmes** — Cards for **Physics**, **Chemistry**, **Biology**, **English**, **Mathematics**, and **Entrance & Crash Batch Coaching** (Engineering & NEET entrance coaching, Sunday batches, +1 & +2 Crash Batch, and Malayalam-to-English bridge course note). Each card's **Enquire Now** button opens the floating enquiry widget pre-filled with that programme name.
- **Why Choose PHASE Academy** — Genuine institutional strengths sourced from the existing website and official posters (zero fabricated statistics or rankings).
- **Our Founders** — Leadership profiles for **Gokulthulasi** (`MSc. Physics`) and **Ameer** (`MSc. Chemistry`) using unmodified original photographs.
- **Programme & Classroom Video Showcase** — 11 curated genuine videos organised into categories (*Classroom & Teaching*, *Practical & Guidance*, *Campus & Events*). Features ambient-staged framing (no awkward cropping), muted autoplay when visible via `IntersectionObserver`, pause when scrolled away, sequential auto-advance & looping, single active video loading, fallback play overlay, progress scrubbing, mute/unmute, previous/next, and fullscreen controls.
- **Academy Photo Gallery & Lightbox** — Category-filtered masonry grid with lazy loading and a full-screen keyboard & touch-swipe lightbox (*Teaching Sessions*, *Classroom & Lab*, *Events & Celebrations*, *Official Boards & Posters*).
- **Mandatory Floating Enquiry Widget** — Fixed bottom-right **Enquire Now** button expanding to **WhatsApp**, **Email**, and **Phone** enquiry options with dynamic programme-specific pre-filled messages, outside-click & Escape closing, and mobile safe-area support.
- **Contact Us & Campus Map Switcher** — Verified Kallara & Kilimanoor campus details, official phone/email/Instagram links, quick action buttons, and a responsive Google Maps switcher with **Get Directions**.
- **University-Style Footer** — Multi-column layout with logo, navigation, programmes, contacts, social icons, copyright, and smooth Back-to-Top button.
- **Accessibility & Performance** — Semantic HTML, keyboard focus indicators, ARIA roles/labels, reduced-motion respect, lazy-loaded gallery images, on-demand video loading, and zero external JS dependencies.

---

## Project Structure

```text
webphase/
├── index.html                        # Main semantic institutional website
├── .nojekyll                         # Ensures clean static asset serving on GitHub Pages
├── README.md                         # Project overview & deployment guide
├── css/
│   └── styles.css                    # Complete responsive design system
├── js/
│   ├── data.js                       # Verified institutional content & media manifest
│   └── main.js                       # Slideshow, video theater, gallery, lightbox & widget
└── assets/
    ├── logos/                        # Transparent logo, emblem, solid logo, favicon
    ├── images/
    │   ├── hero/                     # Clean slideshow stills from academy videos
    │   ├── about/                    # Classroom teaching & inauguration lamp-lighting stills
    │   ├── programmes/               # Subject-matched genuine academic stills
    │   ├── founders/                 # Original unmodified portraits (Gokulthulasi, Ameer)
    │   ├── posters/                  # Clean uncropped official result & crash batch posters
    │   ├── gallery/                  # Curated unique academy life, lab & event photographs
    │   └── thumbnails/               # Portrait poster thumbnails for the Video Showcase
    └── videos/
        ├── classroom/                # 5 teaching, demo, notes & revision test videos
        ├── programmes/               # Biology lab & NEET career guidance videos
        └── events/                   # Inauguration, academy life, Onam & batch gathering videos
```

> **Note:** All originally uploaded files remain safely preserved in the root folder and were not deleted. Student review/testimonial videos (`std review.mp4`, `studentrev.mp4`, `studreview.mp4`), duplicate/cropped halves of posters, the blurry checkerboard logo (`phasee.png`), and the Instagram-stickered poster were intentionally excluded from the live website in accordance with project guidelines.

---

## Local Preview

Open a terminal in the project folder and run a lightweight local server:

```bash
# Python 3
python -m http.server 8000
```

Then visit `http://localhost:8000/` in your browser. (Avoid opening `index.html` via `file://` if testing video controls or fullscreen behavior.)

---

## GitHub Pages Deployment Instructions

This website uses **pure static HTML, CSS, and JavaScript** with **relative asset paths** (`assets/...`, `css/...`, `js/...`), making it natively compatible with GitHub Pages without any build step.

1. Create or open the repository **`phaseacademy.github.io`** (or your target GitHub Pages repository).
2. Ensure the following files and folders are committed to the root of the `main` branch:
   - `index.html`
   - `.nojekyll`
   - `css/`
   - `js/`
   - `assets/`
   - `README.md`
   *(Optional: keep your raw unedited backup uploads outside the repository or in a separate private backup folder if you wish to keep the public GitHub repo smaller — note the 11 videos inside `assets/videos/` total ~69 MB, and every file is well under GitHub's 100 MB per-file limit.)*
3. Push your changes:
   ```bash
   git add index.html .nojekyll css js assets README.md
   git commit -m "Redesign PHASE Academy website"
   git push origin main
   ```
4. In GitHub, open **Repository → Settings → Pages**.
5. Under **Build and deployment**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` · Folder: `/ (root)`
   - Click **Save**.
6. Wait 1–2 minutes and visit **https://phaseacademy.github.io/**.

---

## Genuinely Missing Information (Optional to Add Later)

No missing details were fabricated. You may optionally share the following later if you would like them added:

- Exact verified Google Maps pin links / street addresses / PIN codes for **Kallara (HMT Building)** and **Kilimanoor (Puthiyakavu)** campuses.
- Individual faculty name(s) for **Mathematics**.
- Official **office / class hours** (e.g., Monday–Sunday timings).
- High-resolution horizontal DSLR campus/classroom photographs (to replace video-extracted hero stills if desired).
- Separate clean **Chemistry** lab or classroom photo/video clip.
- Official **WhatsApp number confirmation** if different from `+91 79073 97409`.
