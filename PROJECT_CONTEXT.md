# KV GOLD — Complete Project Context & Architecture Reference

> **Document Type:** System Architecture & Project Blueprint  
> **Repository:** `c:\Users\aakas\OneDrive\Pictures\kvgold\KvGold`  
> **Brand:** KV GOLD (Sovereign Wealth & Trusted Seller)  
> **Headquarters:** Ramanathapuram, Coimbatore, Tamil Nadu – 641045  
> **Contact:** +91 98943 52616 | `info@kvgold.in` | [WhatsApp Community](https://chat.whatsapp.com/LMO9P9TuHJxLToDEeX2YPH?s=cl&p=a&mlu=4&ilr=4)  
> **Created:** 2026-11-28  

---

## 1. Executive Summary & Brand Identity

**KV GOLD** is an ultra-luxury, high-performance web experience designed for an esteemed precious metals and jewelry enterprise based in Coimbatore, Tamil Nadu. The platform blends traditional Tamil cultural heritage with cutting-edge visual design (Apple Vision Pro-grade aesthetics, 60–120 FPS WebP/Canvas frame scrub, WebGL 3D cloth simulation, and GSAP/Lenis smooth scroll architecture).

### Core Brand Philosophy
* **Brand Motto:** *Trusted Seller • Sovereign Wealth*
* **Tamil Core Value Propositions:**
  * *"காலம் வென்ற தூய பொன்"* (Timeless, pure gold)
  * *"நம்பிக்கையுடன் வாங்குங்கள் • தெளிவுடன் விற்குங்கள்"* (Buy with trust, sell with clarity)
  * *"என்றும் குறையாத மங்கலம் • தலைமுறை காக்கும் பொன் செல்வம்"* (Everlasting prosperity, wealth safeguarding generations)
* **3 Pillars of Trust:**
  1. **Transparent Value** (*தெளிவான மதிப்பு*): Fair market rates, open pricing formulas, no hidden deductions.
  2. **Customer-First Service** (*வாடிக்கையாளருக்கு முன்னுரிமை*): Zero-pressure valuation, personalized consultation.
  3. **Trusted Quality** (*நம்பிக்கையான தரம்*): BIS 916 Hallmarked gold, HUID 6-digit laser tracking, Germanometer XRF purity certification.

---

## 2. Technical Stack & Build Setup

### Runtime & Core Libraries
* **Framework:** React 19 (`react: ^19.2.8`, `react-dom: ^19.2.8`)
* **Build System:** Vite 8.3.0 (`@vitejs/plugin-react: ^6.1.1`)
* **Linter:** Oxlint (`oxlint: ^1.81.0`)
* **Smooth Scrolling:** Lenis 1.3.26 (`lenis`) synchronized with GSAP ticker loop.
* **Animation Engines:**
  * **GSAP 3.15.0 + ScrollTrigger**: Scroll-driven storytelling, timelines, pinned sequences.
  * **Framer Motion 13.4.0**: Stacked testimonial card decks, gestures, smooth spring animations.
  * **HTML5 Canvas (2D & WebGL)**: 115-frame video scrub, 3D molten gold river universe, Crumpled paper unwrap simulation, Murmuration particle effects.
* **Icons:** `lucide-react: ^1.47.0`
* **QR Processing:** `qrcode: ^1.5.4` + custom canvas compositing.

### Development Commands
```bash
# Set PATH for Node if needed in Windows PowerShell:
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH

# Install packages
npm.cmd install

# Start development server
npm.cmd run dev

# Production build
npm.cmd run build

# Code linting
npm.cmd run lint
```

---

## 3. High-Level Architecture & Component Map

```mermaid
flowchart TD
    App["src/App.jsx (Main Application Root)"]
    Lenis["Lenis Smooth Scroll Engine + GSAP Ticker Sync"]
    Intro["CinematicSiteIntro.jsx (WebGL Crumpled Paper + Video Intro)"]
    VCardModal["KVGoldDigitalVisitingCard.jsx (/visiting-card Route)"]
    CanvasBg["KVGoldCinematicBackground.jsx (3D Molten Gold Universe Canvas)"]
    MouseGlow["MouseGlow.jsx (Apple Vision Pro Mouse Follow Glow)"]
    Nav["Navbar.jsx (Banner Video + Quotes + Dynamic Header Height)"]
    Ticker["GoldPriceTicker.jsx (Live XAU/INR & Silver Ticker)"]
    Hero["Hero.jsx (115-Frame WebP Canvas Scrub)"]
    Pillars["GoldTrustPillars.jsx (3 Pillars + Looping Video Backdrops)"]
    ScrollExp["KVGoldScrollExplore.jsx (GSAP Scrubbed Gateway)"]
    Collection["GoldCollection.jsx (Chains + Ornaments Marquees)"]
    Inspector["JewelleryInspectorModal.jsx (360° Spin + Macro Loupe + Hallmark)"]
    Buying["GoldBuyingService.jsx (6 Services + 6-Step Valuation Timeline)"]
    Journey["JourneyOfGold.jsx (2005-2026 Sovereign Price Growth & SVG Laser)"]
    Conclusion["JourneyConclusion.jsx (Heritage Storytelling & Consultation CTAs)"]
    Tree["GoldTreeExperience.jsx (Interactive 3D Hanging Jewellery Tree)"]
    VidReveal["VideoReveal.jsx (Golden Vault Doors + Brand Film)"]
    Founders["Founders.jsx (Scroll-Driven Leadership Presentation)"]
    WhyVideo["WhyKVGoldVideo.jsx (Golden Doors + Why KV Gold Film)"]
    Testimonials["Testimonials.jsx (Framer Motion Stacked Deck)"]
    QRExp["KVGoldQRExperience.jsx (Hide-and-Seek Mascot QR Stage)"]
    Store["StoreLocatorDoorstep.jsx (Coimbatore Branch + Real Google Maps)"]
    Footer["Footer.jsx (Brand Links + Dither Mouse Spotlight + Socials)"]

    App --> Lenis
    App --> Intro
    App --> VCardModal
    App --> CanvasBg
    App --> MouseGlow
    App --> Nav
    Nav --> Ticker
    App --> Hero
    App --> Pillars
    App --> ScrollExp
    App --> Collection
    Collection --> Inspector
    App --> Buying
    App --> Journey
    App --> Conclusion
    App --> Tree
    App --> VidReveal
    App --> Founders
    App --> WhyVideo
    App --> Testimonials
    App --> QRExp
    App --> Store
    App --> Footer
```

---

## 4. Deep-Dive Section Specifications

### 1. `CinematicSiteIntro.jsx` & `CrumpledPaperReveal.jsx`
* **Purpose:** Luxury welcome screen offering a tactile paper invitation experience.
* **Mechanism:**
  * Centre-stage WebGL crumpled cloth/paper ball (`/images/kv-gold-brand-invitation-opt.jpg`) surrounded by `DataRain` golden particle rain streams.
  * Desktop: Hovering unfolds the paper to reveal the KV GOLD brand emblem; pointer leave re-folds it into a ball.
  * Mobile: Single tap unfolds; tapping outside closes.
  * Clicking the revealed brand identity plays the full cinematic brand introduction video (`/videos/Gold_coin_brand_introduction_video_53e51ce1.mp4` on desktop, `f8997365.mp4` on mobile) with unmuted stereo audio.
  * On video completion, a golden radial bloom expansion transitions smoothly into the homepage, unfreezing the Lenis smooth scroll engine.
  * Supports bypass via query parameter `?skipIntro=true` or `#skipIntro`.

### 2. `KVGoldCinematicBackground.jsx`
* **Purpose:** Continuous global canvas background situated at `z-index: 0`.
* **Visual Layers:**
  * 3D molten gold river terrain grid with diagonal flow and sine wave undulations.
  * Periodic light sweeps across surface vertices simulating reflective metallic glints.
  * 3D tumbling gold flakes and shards.
  * Multi-depth particle field (90% faint, 8% medium, 2% high-luminance specks).
  * Center content safe-zone vignette ensuring text above remains 100% readable.
  * Auto-throttling via `IntersectionObserver` and `visibilitychange` to save GPU cycles when hidden.

### 3. `Navbar.jsx` & `GoldPriceTicker.jsx`
* **Navbar:**
  * Dynamic height measurement exposed as `--header-height` CSS variable.
  * Background video loop (`/videos/kv-gold-banner-background.mp4`) with luxury glassmorphic contrast overlay.
  * Central crest emblem (`KV`) flanked by symmetrical Tamil heritage quotes.
* **Ticker:**
  * Fetches real precious metal prices from `src/services/goldPriceService.js` (XAU/INR conversion + silver).
  * Auto-polls every 5 minutes and refreshes on tab refocus.
  * Displays: **24K**, **22K (916)**, **18K (750)**, and **Silver (999)** rates with timestamp and status pill (`LIVE RATE` or `LATEST RATE`).
  * Seamless marquee loop using Track A + Track B translation without glitching.

### 4. `Hero.jsx` (Scrubbed Canvas Sequence)
* **Canvas Dimensions:** 1280x720 fixed 16:9 canvas rendering 115 optimized WebP frames (`/gold-frames/frame_001.webp` to `frame_115.webp`).
* **Frame Chunk Loader:** Loads frames 1–15 immediately for instant first-paint, then streams remaining frames during browser idle periods.
* **Storytelling Phases:**
  * **Phase 1 (Progress 0.00 – 0.015):** Left hero badge and primary value statement; instantly hides as soon as user begins scrolling.
  * **Phase 2 (Progress 0.10 – 0.65):** Poetic Tamil heritage quote on the right (*"தென்னகத்து திருமண மங்கலத்தின் புனிதமும்..."*).
  * **Phase 3 (Progress > 0.70):** Bottom royal Tamil finale statement (*"என்றும் குறையாத மங்கலம் • தலைமுறை காக்கும் பொன் செல்வம்"*).

### 5. `GoldTrustPillars.jsx`
* Displays 3 core business values:
  1. *Transparent Value* (`Weighing_scale_and_gold_coins_...mp4`)
  2. *Customer-First Service* (`Gold_jewelry_displayed_on_velvet_...mp4`)
  3. *Trusted Quality* (`Gold_ornament_with_tools_...mp4`)
* Interactive video cards with dynamic playback management via `IntersectionObserver`.

### 6. `GoldCollection.jsx` & `JewelleryInspectorModal.jsx`
* **Marquee Rows:**
  * **Row 1 — 10 Chain Models:** Rope Chain (*முறுக்கு சங்கிலி*), Sachin Chain (*சச்சின் செயின்*), Curb Chain (*கொடி சங்கிலி*), Box Chain (*பாக்ஸ் செயின்*), Ball Chain (*குண்டு சங்கிலி*), Snail Chain (*நத்தை செயின்*), Snake Chain (*பாம்பு செயின்*), Wheat Chain (*கோதுமை செயின்*), Floral Chain (*மலர் சங்கிலி*), Matchbox Chain (*மேட்ச் பாக்ஸ் செயின்*).
  * **Row 2 — 9 Ornaments & Bullion:** Gold Rings (*மோதிரங்கள்*), Necklaces (*நெக்லஸ்*), Earrings (*காதணி*), Bangles (*வளையல்கள்*), Pendants (*பெண்டண்ட்கள்*), Temple Jewellery (*கோவில் நகைகள்*), Gold Coins (*தங்க நாணயங்கள்*), Gold Bars (*தங்க கட்டிகள்*), Anklets (*கால்சங்கிலிகள்*).
* **Inspector Modal (`JewelleryInspectorModal.jsx`):**
  * Rendered via `React.createPortal` into `document.body` (z-index 999999).
  * Mode 1: **360° Spin** — Interactive drag and smooth auto-rotation.
  * Mode 2: **Macro Zoom** — 2.2x loupe lens magnifier tracking mouse/touch pointer.
  * Mode 3: **Hallmark & Certification** — Detailed BIS 916 Hallmark breakdown, 6-digit HUID laser mark verification, and Germanometer XRF testing details.
  * Direct CTAs: WhatsApp enquiry with pre-filled item parameters and telephone hotline trigger.

### 7. `GoldBuyingService.jsx`
* **6 Core Services:**
  1. Buy Gold Jewellery (Daily wear & bridal pieces with zero hidden charges)
  2. Sell Your Gold (Instant settlement based on prevailing market rates)
  3. Custom Jewellery (Custom artisan bespoke design service)
  4. Fair & Clear Pricing (Full breakdown of purity, weight, and making charges)
  5. Doorstep & In-Store Consultation (Flexible appraisal at store or home)
  6. Exclusive Offers & Benefits (0% wastage festival schemes & community perks)
* **6-Step Transparent Valuation Workflow:**
  1. Bring Your Gold → 2. Physical Assessment → 3. Purity & Weight Review (Germanometer XRF) → 4. Rate-Based Valuation → 5. Clear Communication → 6. Customer Decision (No Obligation).

### 8. `JourneyOfGold.jsx` & `JourneyConclusion.jsx`
* **Storyline:** Visualizes sovereign (1 pavan = 8 grams) 22K gold rate inflation from 2005 to 2026:
  * **2005:** ₹7,000
  * **2010:** ₹18,500 (+164%)
  * **2015:** ₹26,343 (+42%)
  * **2020:** ₹48,651 (+85%)
  * **2025:** ₹99,000 (+103%)
  * **2026:** ₹1,21,600 (Historic **17x** increase over two decades)
* **Visuals:** SVG laser timeline path with dynamic dashoffset calculations and `MurmurationWordmark` particle effects.

### 9. `GoldTreeExperience.jsx` (பொன் விருட்சம்)
* An interactive golden tree with SVG branches and mouse parallax depth.
* 9 hanging gold ornaments suspended on delicate golden filaments:
  * Bridal Gold Necklace, Temple Heritage Jewellery, Sovereign Pendant, Antique Bangles, Royal Earrings, 24K Sovereign Coin, Diamond Cut Rings, Traditional Anklets, Bullion Gold Bar.

### 10. `VideoReveal.jsx` & `WhyKVGoldVideo.jsx`
* Cinematic golden vault double doors with filigree and center crests.
* As the user scrolls into view, the double doors smoothly part open (1.5s transition), unveiling autoplaying brand documentary films (`/brand-film.mp4` and `/videos/why-kv-gold.mp4`) with custom mute/unmute and replay controls.

### 11. `Founders.jsx` (Leadership & Vision)
* Scroll-linked cinematic composition:
  * Top: KV GOLD crest and brand anchor physically rises upward as user scrolls.
  * Bottom: Dual founder portraits move inward toward the center:
    * **Owner / Founder** (*தலைமை இயக்குநர்*): Pillar of trust, vision, and craftsmanship.
    * **Co-Founder** (*இணை நிறுவனர்*): Strategic growth, innovation, and modern customer experience.

### 12. `Testimonials.jsx` (`TestimonialsCard.jsx`)
* Interactive VengeanceUI stacked deck powered by Framer Motion.
* Authentic reviews from verified customers across Tamil Nadu (Coimbatore, Chennai, Madurai, Salem) sharing experiences with the 11-month gold plan, 0% wastage wedding redemption, and transparent exchange policies.

### 13. `KVGoldQRExperience.jsx`
* Interactive QR portal positioned above the footer.
* Features a playful, looping animated mascot (`/videos/kv-gold-qr-mascot.mp4`) playing hide-and-seek behind a high-resolution scannable QR code (`/images/kvgold-qr-exact.png`).
* Scanning redirects users to the Digital Visiting Card route (`/visiting-card`).

### 14. `StoreLocatorDoorstep.jsx`
* Dedicated Coimbatore branch showcase:
  * **Address:** Ramanathapuram, Coimbatore, Tamil Nadu – 641045
  * **Phone:** 98943 52616 | **Operating Hours:** 9:00 AM – 9:00 PM
  * **Coordinates:** `10.998906, 76.9961401`
  * Features real Google Maps embed with full-screen expansion toggle, turn-by-turn navigation link, and Germanometer XRF testing facility badge.

### 15. `KVGoldDigitalVisitingCard.jsx` & `vcardConfig.js`
* Full digital visiting card view accessible via `#visiting-card` or `/visiting-card`.
* Provides one-tap **Save Contact (.VCF)** button generating standard `vCard 3.0` format, direct WhatsApp inquiry, telephone dialer, and business overview.

### 16. `Footer.jsx` & Floating Hotlines
* 3-column layout (Brand, Explore Links, Connect details) with interactive pointer spotlight dither canvas effect.
* Sticky bottom-right floating quick hotlines for instant WhatsApp chat and direct phone calls.

---

## 5. Directory & Asset Structure

```
c:\Users\aakas\OneDrive\Pictures\kvgold\KvGold\
├── index.html
├── package.json
├── vite.config.js
├── README.md
├── PROJECT_CONTEXT.md               <-- This Document
├── public/
│   ├── brand-film.mp4
│   ├── favicon.svg
│   ├── chains/                      <-- 10 Chain model PNGs (rope, box, curb, etc.)
│   ├── collection/                  <-- 9 Ornament PNGs (rings, necklaces, coins, bars)
│   ├── founders/                    <-- founder.jpg & co-founder.jpg
│   ├── gold-frames/                 <-- 115 WebP hero frames (frame_001.webp - frame_115.webp)
│   ├── images/                      <-- Brand invitation & QR codes
│   ├── mascot/                      <-- Clean PNG mascots
│   └── videos/                      <-- Brand films, mascot videos & pillar background clips
├── src/
│   ├── App.jsx                      <-- Root composition & Lenis orchestration
│   ├── main.jsx                     <-- React entry point
│   ├── components/
│   │   ├── CinematicSiteIntro.jsx
│   │   ├── CrumpledPaperReveal.jsx
│   │   ├── DataRain.jsx
│   │   ├── Footer.jsx
│   │   ├── Founders.jsx
│   │   ├── GoldBuyingService.jsx
│   │   ├── GoldCollection.jsx
│   │   ├── GoldParticleCanvas.jsx
│   │   ├── GoldPriceTicker.jsx
│   │   ├── GoldTreeExperience.jsx
│   │   ├── GoldTrustPillars.jsx
│   │   ├── Hero.jsx
│   │   ├── JewelleryInspectorModal.jsx
│   │   ├── JourneyConclusion.jsx
│   │   ├── JourneyOfGold.jsx
│   │   ├── KVGoldCinematicBackground.jsx
│   │   ├── KVGoldDigitalVisitingCard.jsx
│   │   ├── KVGoldQRExperience.jsx
│   │   ├── KVGoldScrollExplore.jsx
│   │   ├── MouseGlow.jsx
│   │   ├── Navbar.jsx
│   │   ├── Preloader.jsx
│   │   ├── SocialFlipButton.jsx
│   │   ├── StoreLocatorDoorstep.jsx
│   │   ├── Testimonials.jsx
│   │   ├── TestimonialsCard.jsx
│   │   ├── VideoReveal.jsx
│   │   ├── WhyKVGoldVideo.jsx
│   │   └── ui/
│   │       └── murmuration-wordmark.tsx
│   ├── config/
│   │   └── vcardConfig.js
│   ├── services/
│   │   └── goldPriceService.js
│   ├── styles/                      <-- 20+ specialized modular CSS stylesheets
│   └── utils/
│       └── qrGenerator.js
└── scripts/
    ├── extract-poster.mjs
    ├── process-mascot.cjs
    └── test-*.mjs
```

---

## 6. Key Design Tokens & Color Palette

* `--color-bg`: `#080205` (Deep Obsidian Void)
* `--color-burgundy`: `#150308` (Royal Burgundy Velvet)
* `--color-burgundy-rich`: `#7A0019`
* `--color-gold`: `#D4AF37` (Classic Gold)
* `--color-gold-bright`: `#F9E79F` / `#FFF2B2` (Shimmering Champagne Gold)
* `--color-gold-dark`: `#8B6D1B`
* `--color-cream`: `#FAF5EB`
* `--font-serif`: Playfair Display / Cormorant Garamond / Tamil Heritage Serif
* `--font-sans`: Inter / Plus Jakarta Sans / System Sans

---

## 7. Performance & Engineering Highlights

1. **60–120 FPS Rendering:**
   * Hero uses preloaded WebP image array drawn directly on canvas inside an RAF lerp loop (`lerp = 0.55`), completely decoupling high-frequency scroll scrubbing from React render cycles.
2. **Resource Management:**
   * All heavy background videos and WebGL canvases use `IntersectionObserver` to automatically sleep when out of view, and resume when scrolling back into the viewport.
   * Tab visibility changes (`visibilitychange` API) halt all RAF tickers to preserve device battery and memory.
3. **Responsive Architecture:**
   * Fluid scaling across mobile (<480px), tablet (768px–1024px), desktop (1280px+), and ultrawide viewports.
   * Touch event listeners and media query listeners dynamically adapt layouts (e.g., swapping hero video sources and disabling hover-dependent cloth folds in favor of touch triggers).
4. **Accessibility (a11y):**
   * Full `prefers-reduced-motion` compliance across Hero canvas scrubbing, Ticker marquees, Paper unwrap simulations, and video backdrops.
   * Keyboard ESC support for modal dismissal with focus-restoration back to trigger elements.
5. **Intro Video & First-Load Acceleration:**
   * **MP4 Box Optimization:** Removed 1MB empty `free` filler boxes from `Gold_coin_brand_introduction_video_53e51ce1.mp4` (4.52MB -> 3.57MB) and `Gold_coin_brand_video_intro_f8997365.mp4` (4.06MB -> 3.11MB) and adjusted `stco` tables, cutting ~21% download overhead and dead seeks.
   * **Resource Deferral:** Background site elements (`KVGoldCinematicBackground`, `Hero` 115 frames chunk loading, and `Navbar` loop video) are paused while `!introDone`, freeing 100% network bandwidth and GPU for the intro video.
   * **Zero-Lag Video Playback:** Removed heavy CSS `filter: drop-shadow` and 64px Gaussian blur layers during full-screen video playback; auto-sleeps `DataRain` and tears down WebGL cloth simulations after the 400ms crossfade.
   * **Browser Priority Preloading:** Added `<link rel="preload" as="video">` and poster image preloads directly into `index.html`.
