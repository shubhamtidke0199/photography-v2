# Master Prompt — Premium Photography + Film Studio Homepage

> **Use this prompt** to build or regenerate the complete homepage for a premium Photography, Cinematography, Wedding Films, Reels, Fashion, Portrait & Event Production Studio.
>
> **Stack:** React 19 · Vite · TypeScript · Tailwind CSS · GSAP + ScrollTrigger · Lenis · Three.js · React Router
>
> **Primary conversion goal:** WhatsApp enquiry. No payments. No instant booking. No accounts.

---

## ONE-SENTENCE BRIEF

Build a cinematic, art-directed homepage that feels like entering a movie — not browsing a photography business — so visitors immediately think *“I want my wedding / event / story to look like THAT”* and click **CHECK YOUR DATE** or **WHATSAPP US**.

---

## WHAT THIS IS NOT

Do **not** build a conventional website.

Avoid:
- Heading → paragraph → 3 cards → button patterns
- Generic black + gold luxury templates
- Glassmorphism, gradient backgrounds, SaaS layouts
- Rounded cards everywhere, icon grids, “Why Choose Us”
- Camera / heart / wedding ring icons
- Pricing tables, fake awards, fake press logos, fake celebrity clients
- Generic copy (“Capturing memories that last forever”)
- Perfect centering on everything
- Bouncy / cartoon animations

**~75% of the screen should be photography and video.** UI frames the artwork.

---

## CREATIVE DIRECTION

Combine:
- Bollywood cinematic grandeur
- Hollywood cinematography
- Luxury Indian destination weddings
- Vogue / fashion editorial photography
- Film-festival aesthetics
- Premium production-house websites
- Artistic photography portfolios
- Modern editorial web design

**Position the studio as:** a premium **Photography, Film & Visual Production Studio** — weddings, fashion, models, brands, advertising, commercial films, reels, events.

**Emotional journey:**
```
AWE → ACTION → CURIOSITY → EMOTION → ARTISTRY → PROOF
→ PERSONALITY → TRUST → DESIRE → BOOKING
```

**Final feeling:** *A MOVIE TRAILER × A VOGUE EDITORIAL × A LUXURY WEDDING FILM × A DIGITAL ART EXHIBITION*

---

## VISUAL SYSTEM

| Token | Value | Usage |
|---|---|---|
| Background | `#080808` | Primary dark sections |
| Secondary | `#111111` | Cards, overlays, nav blur base |
| Warm Ivory | `#F4F0E8` | Editorial contrast sections |
| Muted text | `#A7A7A7` | Labels, secondary copy |
| Champagne | `#C6A66A` | **Extremely sparing** — accents only |

- Avoid generic black + gold styling. Let photography supply colour.
- Alternate ivory sections against predominantly black sections.
- Add **subtle film grain** overlay on hero and select cinematic sections (CSS or canvas, very light).

---

## TYPOGRAPHY

**Editorial Serif** (headlines): Canela, Bodoni Moda, or Cormorant Garamond  
**Modern Sans** (labels, UI, body): Inter, Manrope, or Neue Haas Grotesk

Rules:
- Typography is a **major visual element** — use enormous headings
- Combine **serif italic** with **clean uppercase sans-serif**
- Small labels: uppercase sans, increased letter-spacing (`0.12em–0.2em`)
- Copy: short, poetic, confident — never overcrowded

**Copy tone examples:**
- “Some stories deserve more than a photograph.”
- “Your life doesn't happen in poses.”
- “Love doesn't follow a script.”
- “Some moments need to move.”
- “Make memories look like cinema.”

---

## GLOBAL COMPONENTS (BUILD FIRST)

### Navigation
- Transparent over hero
- **Left:** Studio name / logo
- **Center:** WORK · FILMS · SERVICES · ABOUT · JOURNAL
- **Right:** BOOK A SHOOT ↗
- On scroll: subtle dark translucent + blur background
- Minimal, elegant, no hamburger clutter on desktop

### Floating WhatsApp (always visible)
- **Not** a default green circle blob
- Desktop bottom-right: small premium pill — WhatsApp icon + **WHATSAPP US**
- Mobile: sticky bottom bar — **WHATSAPP | CHECK DATE**
- Champagne or ivory accent on dark, not neon green

### Booking Enquiry Panel (drawer / fullscreen)
Triggered by: CHECK AVAILABILITY, CHECK YOUR DATE, BOOK A SHOOT, START A PROJECT, service CTAs

**Title:**
```
TELL US
ABOUT YOUR STORY.
```

**Fields:**
- Name
- WhatsApp Number
- What are we shooting? (dropdown: Wedding, Pre-Wedding, Portrait, Event, Fashion, Brand/Commercial)
- Event Date
- City / Location
- Tell us a little about it (textarea)

**Submit:** CONTINUE ON WHATSAPP ↗  
→ Pre-fill WhatsApp message with form data. No payment. No checkout. No account.

### Custom Cursor (desktop only)
- Default: small minimal circle
- Gallery: **VIEW ↗**
- Film/video: **PLAY ▶**
- Story: **EXPLORE ↗**
- CTA hover: cursor subtly expands  
Never break usability. Disable on touch devices.

### Motion System
- **GSAP + ScrollTrigger** for scroll storytelling
- **Lenis** for smooth scroll
- **Framer Motion** only where GSAP is overkill (micro UI)
- Masked typography reveals, parallax, pinned sections, horizontal scroll-jacking, still→video transitions, magnetic CTAs
- Everything slow, deliberate, cinematic — **no bounce**

---

## SECTION-BY-SECTION SPEC

---

### SECTION 01 — CINEMATIC HERO (100vh)

**Purpose:** Establish this is a full visual production house — not just weddings.

**Background:** Fullscreen cinematic video montage (10–15s loop, muted until showreel). Fast but elegant cuts between:

| Wedding world | Fashion / commercial world |
|---|---|
| Luxury destination wedding | Fashion model in studio |
| Bride close-up | High-fashion editorial portrait |
| Emotional family moment | Model walking toward camera |
| Couple pre-wedding | Outdoor fashion campaign |
| Wedding dance floor | Beauty close-up |
| Drone shot | Commercial product shoot |
| Night celebration | Advertising campaign set |
| Romantic close-up | Director instructing model |
| Cinematographer filming | Studio lighting setup |
| BTS wedding moment | Brand/product hero shot |
| | Bollywood-inspired portrait |
| | Concert/event footage |
| | Vertical social production |

**Overlay:** Subtle dark gradient + very light film grain  
**Do NOT** make footage overly bright or commercial

**Load animation:**
1. Background starts black
2. Video fades in
3. Logo appears
4. Small label reveals
5. Headline reveals line-by-line (clip/mask)
6. Italic word delayed slightly
7. Final word (“CREATE”) appears last
8. CTAs fade upward

**Content layout (upper-left bias, NOT centered in a card):**

Small label:
```
PEOPLE · STORIES · FASHION · FILMS · BRANDS
```

Massive headline:
```
WE DON'T JUST
CAPTURE.

WE
CREATE.
```
*(Alternative line: make one key word italic serif — e.g. “CREATE” dominates)*

Supporting:
```
Wedding Photography · Cinematography · Reels · Portraits · Events · Fashion · Commercial
```

**CTAs:**
- Primary: **START A PROJECT ↗**
- Secondary: **▶ WATCH SHOWREEL**
- Tertiary (smaller): **BOOK A SHOOT ↗**

Bottom corner: **SCROLL TO EXPERIENCE ↓**

**Scroll behaviour:**
- Video scales 1.0 → ~1.08
- Headline drifts upward
- Overlay darkens slightly
- Next section overlaps/reveals naturally

**Mobile:** Portrait-cropped hero video. Typography stays huge. Stack CTAs.

---

### SECTION 02 — IMMEDIATE BOOKING ACTION (Ivory `#F4F0E8`)

**Purpose:** Convert awe into action. Do NOT follow hero with About.

Small:
```
YOUR STORY STARTS HERE
```

Large:
```
WHAT ARE
WE SHOOTING?
```

**Shoot type selector** — NOT rounded cards. Large editorial text rows:

```
01 — WEDDING ↗
02 — PRE-WEDDING ↗
03 — PORTRAIT ↗
04 — EVENT ↗
05 — FASHION ↗
06 — BRAND / COMMERCIAL ↗
```

On hover: corresponding photograph reveals/expands behind the text row.

Bottom:
```
ALREADY HAVE A DATE?
CHECK AVAILABILITY ↗
```
→ Opens booking enquiry panel.

---

### SECTION 03 — ARTISTIC INTRODUCTION (Dark `#080808`)

Editorial asymmetric layout.

Small:
```
NOT JUST PHOTOGRAPHS.
```

Huge (typography may overlap image):
```
SOME STORIES
DESERVE TO BE
FELT.
```

Huge portrait wedding photograph beside/overlapping type.

Tiny paragraph:
```
We photograph the moments you planned
and the ones you never saw coming.
```

CTA: **DISCOVER OUR WORK ↗**

**Parallax:** Image and typography move at different scroll speeds.

---

### SECTION 04 — SERVICES AS CINEMA (Dark)

Small:
```
WHAT WE CREATE
```

Huge:
```
STORIES IN
EVERY FORM.
```

**Immersive vertical list** — NOT a grid. Alternate image left/right.

| # | Service | Copy | CTA |
|---|---|---|---|
| 01 | WEDDINGS | The chaos. The tears. The laughter. Everything worth remembering. | VIEW WEDDINGS ↗ |
| 02 | CINEMATOGRAPHY | Some memories need movement. | WATCH FILMS ↗ |
| 03 | PRE-WEDDINGS | No guests. No schedule. Just the two of you. | — |
| 04 | PORTRAITS & FASHION | You — seen differently. | — |
| 05 | REELS & SOCIAL FILMS | Stories made to move fast. | — |
| 06 | EVENTS & COMMERCIAL | Energy. People. Brands. Stories. | — |

Each item: huge photograph (portrait OR wide cinematic frame).  
Hover on select items: still image → muted video clip crossfade.

---

### SECTION 04B — FASHION / MODEL / COMMERCIAL SHOWCASE (Ivory or Dark)

**Purpose:** Prove fashion/commercial capability. Visually aggressive editorial shift.

Small:
```
BEYOND THE MOMENT
```

Huge:
```
WE DON'T JUST
DOCUMENT
REALITY.

WE
DIRECT IT.
```

**Composition:** Vogue-inspired. Mix:
- Full-height model portrait
- Extreme beauty close-up
- Studio fashion shot
- Outdoor campaign
- B&W editorial portrait
- Product/brand frame
- Studio BTS photograph

Images break the grid. Type overlaps photos.

**Sub-blocks:**
```
MODEL PORTFOLIOS
Portraits that don't just show what you look like.
They show who you could become.
VIEW PORTFOLIOS ↗

FASHION
Editorials. Lookbooks. Campaigns.
VIEW FASHION ↗

ADVERTISING
From the first concept to the final frame.
START A CAMPAIGN ↗

COMMERCIAL FILMS
Not content. Cinema with a purpose.
WATCH COMMERCIAL WORK ↗
```

**Horizontal editorial gallery:**
- Top row scrolls **LEFT**
- Bottom row scrolls **RIGHT**
- Different parallax speeds
- Mix: models, fashion, beauty, products, BTS, campaigns
- Hover: photo → short BTS/video clip
- Cursor: **VIEW CAMPAIGN ↗**

Feel: flipping through an international fashion magazine.

---

### SECTION 05 — SHOWREEL (Full-screen black)

Almost empty initially.

Small centered:
```
FORGET THE PORTFOLIO.
```

Enormous centered:
```
FEEL
THE STORY.
```

Below:
```
TURN THE SOUND ON ↑
```

Giant cinematic thumbnail. Centered:
```
▶
WATCH THE SHOWREEL
01:24
```

Hover: image scales slowly, play button expands, cursor → **PLAY FILM**  
Click: immersive fullscreen showreel modal (movie trailer feel).

---

### SECTION 06 — SELECTED STORIES (Ivory `#F4F0E8`)

Small:
```
SELECTED STORIES
```

Large:
```
LOVE DOESN'T
FOLLOW A SCRIPT.
```

**Three featured stories — unequal editorial layouts (NOT equal cards):**

**STORY 01** — Full-width massive photograph  
Overlay: **ADITI × ROHAN · UDAIPUR**  
“Two days. Three hundred people. One unforgettable story.”  
**VIEW THEIR STORY ↗**

**STORY 02** — Asymmetric: large portrait left, smaller landscape lower-right  
**KIARA × ARJUN · GOA**  
“Salt in the air. Music everywhere. Love without a script.”

**STORY 03** — Giant landscape, different composition  
Each story = magazine spread.

---

### SECTION 07 — GALLERY EXPERIENCE / THE ARCHIVE (Dark)

Small:
```
THE ARCHIVE
```

Large:
```
MOMENTS
WE CAN'T FORGET.
```

#### Option A — Signature WOW: 3D Vortex Gallery (recommended for desktop hero-of-section)

Implement using **WebGL + Three.js** (`VortexGallery` pattern):

- Full-width or full-viewport immersive section
- ~600 instanced photo planes arranged in a **3D cylindrical helix**
- Photos orbit horizontally; scroll drives vertical travel + rotational momentum
- **Center featured image** updates as user scrolls
- Infinite seamless loop
- Click photo → minimal fullscreen lightbox
- Pause vortex when lightbox open
- Texture atlas + custom GLSL shaders for performance
- GSAP-smoothed scroll velocity; Lenis-compatible

**Technical reference implementation:**
```
VortexGallery class:
- InstancedMesh with custom vertex/fragment shaders
- uScrollY, uSpeedY, uDirection uniforms
- pickAtScreen() for click hit-testing
- Center plane mesh for featured image
- White or dark (#080808) background depending on section tone
```

This is the **“enter the archive”** moment — visitor scrolls through a tunnel of memories.

#### Option B — Editorial masonry (mobile fallback / secondary)

~10–14 images, deliberately varied dimensions:
- Large portrait · small landscape · whitespace · full-width
- Two portraits side-by-side · tiny detail · huge cinematic frame

Hover: scale ~1.03, cursor **VIEW ↗**, click → lightbox.

Include: bride, groom, couple, ceremony, portraits, fashion, details, family, dance, destination, emotional moments.

---

### SECTION 08 — SIGNATURE PHOTO → FILM INTERACTION (Ivory)

**One of the biggest WOW moments on the page.**

Small:
```
A PHOTOGRAPH
CAN ONLY SAY SO MUCH.
```

Beautiful cinematic still (~50–60vw).

**Scroll sequence (pinned):**
1. Image slowly grows
2. Whitespace collapses
3. Typography fades
4. Image reaches ~100vw × 100vh
5. **THE PHOTOGRAPH STARTS MOVING** — reveal it was the first frame of video
6. Overlay text:
```
SOME MOMENTS
NEED TO
MOVE.
```
7. CTA: **EXPLORE OUR FILMS ↗**

User should initially believe it's a photograph.

---

### SECTION 09 — FILMS (Dark)

Small:
```
MOTION PICTURES
```

Large:
```
STORIES
IN MOTION.
```

Horizontal cinematic film strip (vertical scroll → horizontal movement on desktop):

| Film | Duration |
|---|---|
| THE WEDDING FILM | 03:42 |
| THE PRE-WEDDING FILM | 02:18 |
| THE AFTERMOVIE | 01:12 |
| THE REEL | 00:36 |

Large 16:9 thumbnails. Hover → muted autoplay preview.  
Cursor: **PLAY ▶**

---

### SECTION 10 — BEHIND THE MAGIC (Ivory)

Small:
```
WHAT YOU DON'T SEE
```

Huge:
```
BEHIND
THE MAGIC.
```

Copy:
```
The photograph looks effortless.
Getting it wasn't.
```

Energetic collage / horizontal scrolling BTS strip:
- Photographer on ground, running beside couple
- Cinematographer operating camera, drone, lighting
- Team directing, laughing, editing at 2 AM
- Mix photos + vertical BTS video clips
- Some images slightly rotated like physical prints

Tiny handwritten annotations (sparingly):
“worth it.” · “take #17” · “2:13 AM” · “one more shot…” · “trust me.”

Feel: talented but approachable.

---

### SECTION 11 — THE ARTIST (Dark)

Small:
```
THE PERSON BEHIND THE FRAME
```

Huge:
```
BEHIND
THE LENS.
```

Enormous monochrome portrait of photographer. Copy asymmetrically:

```
“I don't want you to pose for photographs.

I want you to forget there's a camera in the room.

Somewhere between the chaos, laughter, nerves and silence —
that's where the photographs live.”
```

Understated stats (placeholders, not fake verified claims):
```
10+ YEARS CREATING
250+ STORIES DOCUMENTED
20+ CITIES
500K+ FRAMES
```

CTA: **MEET THE ARTIST ↗**

---

### SECTION 12 — DESTINATIONS (Dark, typographic)

Small:
```
STORIES HAVE TAKEN US TO
```

Enormous stacked city names:
```
MUMBAI
GOA
UDAIPUR
JAIPUR
DELHI
DUBAI
BALI
```

Hover each city → reveal corresponding destination photograph behind typography.  
City type stays dominant.

Close:
```
WHERE NEXT?
AVAILABLE WORLDWIDE.
ENQUIRE ↗
```

---

### SECTION 13 — REELS (Dark)

Small:
```
VERTICAL CINEMA
```

Huge:
```
9:16
STORIES.
```

Subtext:
```
Cinema doesn't always need a big screen.
```

Horizontal scroll of 5–7 portrait 9:16 reels styled like movie posters:
BRIDE REVEAL · THE ENTRY · AFTER PARTY · PRE-WEDDING · FASHION · BTS · DESTINATION

Hover → muted video playback. **Not** generic Instagram embeds.  
CTA: **WATCH MORE ↗**

Mobile: swipe horizontally.

---

### SECTION 14 — TESTIMONIAL (Full-viewport photo)

Full-viewport cinematic wedding photograph + dark overlay.

Large centered quote:
```
“WE EXPECTED
BEAUTIFUL PHOTOGRAPHS.

WE DIDN'T EXPECT
TO FEEL THE ENTIRE
WEDDING AGAIN.”
```

Small: **RHEA & ARJUN · MUMBAI**

No cards. No stars. No carousel dots. Film-trailer quote energy.

---

### SECTION 15 — FINAL CONVERSION (Full-screen video)

Emotional climax. Fullscreen cinematic video (couple walking away, embrace, fireworks, celebration, sunset portrait).

Dark overlay.

Small:
```
YOUR STORY COULD BE NEXT.
```

Massive:
```
LET'S MAKE
SOMETHING
UNFORGETTABLE.
```

Supporting:
```
Tell us where.
Tell us when.
We'll take it from there.
```

- Primary: **CHECK YOUR DATE ↗**
- Secondary: **WHATSAPP US ↗**

Small footer line:
```
DESTINATION WEDDINGS · EVENTS · PORTRAITS · FILMS · FASHION · COMMERCIAL
```

---

### SECTION 16 — FOOTER (Dark minimal)

Large:
```
STORIES END.
MEMORIES DON'T.
```

Links:
```
INSTAGRAM ↗  YOUTUBE ↗  WHATSAPP ↗  EMAIL ↗
```

Nav: WORK · FILMS · SERVICES · ABOUT · JOURNAL · CONTACT

Enormous studio wordmark spanning nearly full width:
```
STUDIO NAME®
```

Copyright underneath.

---

## MOBILE-SPECIFIC RULES

- Intentional mobile layout — do NOT shrink desktop
- Portrait hero video, huge type, stacked editorial compositions
- Gallery: full-width → portrait → two-up → landscape rhythm
- Reels + BTS: horizontal swipe
- Sticky bottom bar: **WHATSAPP | CHECK DATE**
- Thumb-friendly tap targets
- Vortex gallery → masonry fallback or simplified carousel
- Disable custom cursor

---

## PERFORMANCE REQUIREMENTS

Media-heavy but must feel fast:

- AVIF/WebP images with responsive `srcset`
- MP4/WebM video, compressed, multiple bitrates if possible
- Poster images for all videos
- Lazy-load below-fold media
- Do NOT preload every video — hero first
- CDN delivery
- Mobile-specific lighter assets
- `prefers-reduced-motion`: disable parallax, vortex auto-drift, cursor effects
- Three.js: instanced rendering, texture atlas, pixel ratio cap at 2

---

## FILE / COMPONENT ARCHITECTURE (SUGGESTED)

```
src/
├── pages/Home.tsx
├── components/
│   ├── layout/Nav.tsx, Footer.tsx, WhatsAppButton.tsx, MobileCTABar.tsx
│   ├── booking/EnquiryDrawer.tsx
│   ├── hero/CinematicHero.tsx
│   ├── sections/
│   │   ShootTypeSelector.tsx
│   │   ArtisticIntro.tsx
│   │   ServicesCinema.tsx
│   │   FashionShowcase.tsx
│   │   ShowreelSection.tsx
│   │   SelectedStories.tsx
│   │   GalleryArchive.tsx        ← VortexGallery + masonry fallback
│   │   PhotoToFilm.tsx
│   │   FilmsHorizontal.tsx
│   │   BehindTheMagic.tsx
│   │   TheArtist.tsx
│   │   Destinations.tsx
│   │   ReelsStrip.tsx
│   │   Testimonial.tsx
│   │   FinalConversion.tsx
│   ├── ui/CustomCursor.tsx, Lightbox.tsx, VideoModal.tsx
│   └── motion/useScrollReveal.ts, useHorizontalScroll.ts
├── lib/VortexGallery.ts          ← existing Three.js implementation
└── config/
    ├── site.ts
    ├── gallery.ts
    ├── films.ts
    ├── stories.ts
    └── whatsapp.ts
```

---

## IMPLEMENTATION PHASES

**Phase 1 — Foundation**
Nav, footer, WhatsApp, enquiry drawer, design tokens, typography, Lenis, custom cursor

**Phase 2 — Hero + conversion**
Cinematic hero with load animation, shoot type selector, booking panel

**Phase 3 — Story sections**
Intro, services, fashion showcase, showreel, selected stories

**Phase 4 — Signature interactions**
Vortex gallery (Section 07), photo→film scroll pin (Section 08), films horizontal scroll

**Phase 5 — Trust + close**
BTS, artist, destinations, reels, testimonial, final conversion

**Phase 6 — Polish**
Mobile pass, performance audit, reduced-motion, SEO meta, Open Graph

---

## ACCEPTANCE CRITERIA

The homepage is done when:

1. A first-time visitor understands within 5 seconds: weddings **and** fashion **and** commercial **and** film
2. The page feels art-directed — not templated
3. At least 3 sections create genuine “wow” (hero load, vortex gallery, photo→film)
4. Every primary CTA leads to WhatsApp enquiry or opens the booking drawer
5. Mobile feels intentionally designed, not broken desktop
6. Lighthouse performance ≥ 70 on mobile despite rich media
7. The user's final thought is: **“THIS is how I want my wedding to look.”**

---

## SHORT AGENT PROMPT (COPY-PASTE)

```
Build a complete premium Photography + Film + Fashion + Commercial studio homepage in React/Vite/TypeScript/Tailwind/GSAP/Lenis/Three.js.

This is NOT a normal photography website. It must feel like entering a movie — Bollywood grandeur × Hollywood cinematography × Vogue editorial × luxury destination weddings × film festival aesthetics.

Dark (#080808) + ivory (#F4F0E8) palette. Champagne (#C6A66A) used sparingly. Cormorant Garamond + Inter typography. ~75% photography/video. Art-directed asymmetrical layouts. No generic cards/grids/icons/pricing.

16 sections: (1) fullscreen cinematic multi-world video hero with "WE DON'T JUST CAPTURE. WE CREATE." + START A PROJECT CTA, (2) ivory shoot-type selector with hover photo reveals + booking drawer → WhatsApp, (3) editorial intro with parallax, (4) services as cinematic vertical list with still→video hover, (4B) fashion/commercial Vogue section with opposing horizontal scroll rows, (5) fullscreen showreel, (6) 3 asymmetric selected stories, (7) THE ARCHIVE with Three.js VortexGallery (cylindrical scroll-driven photo helix) + masonry fallback, (8) pinned photo→video scroll reveal, (9) horizontal films strip, (10) BTS collage strip, (11) artist portrait section, (12) typographic destinations hover, (13) 9:16 reels strip, (14) full-viewport testimonial quote, (15) final conversion video + CHECK YOUR DATE, (16) minimal footer.

Global: transparent nav, premium WhatsApp pill (not green blob), custom cursor (VIEW/PLAY/EXPLORE), GSAP ScrollTrigger animations, no bounce. Mobile: sticky WHATSAPP|CHECK DATE bar. Primary goal: WhatsApp enquiry only.

Make people want to be IN these photographs.
```

---

*End of master prompt.*
