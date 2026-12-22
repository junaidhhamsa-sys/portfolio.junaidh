# Visual QA & Design Review

Comparison of the live Next.js portfolio (`http://127.0.0.1:8768`) against the supplied desktop reference screenshot (`Screenshot 2026-12-02 at 1.44.24 AM.png`), excluding the browser chrome, Pinterest UI, and blue mascot overlay.

## 1. Reference Measurements & Design Targets

- **Reference screenshot dimensions**: `2560 × 1600`
- **Hero bounds in reference**: `x = 420` to `2255`, `y = 407` to `1286` (`~879px` height, `~2.09:1` aspect ratio)
- **Sampled reference palette**:
  - Page background: `rgb(244, 244, 246)` (`#f4f4f6`)
  - Hero left/middle: `rgb(237, 238, 241)` (`#edeef1`)
  - Hero right: `rgb(204, 207, 211)` (`#cccfd3`)
  - Heading ink: `rgb(22, 21, 27)`
  - Glass availability card: `rgb(55, 54, 60)`
- **Target layout proportions (1440px desktop)**:
  - Centered max content width around `1120–1200px`
  - Hero height approximately `528px`
  - `32px` hero corner radius
  - Left copy ~`55%` / portrait ~`45%`
  - Monochrome right-aligned portrait with the head extending slightly above the hero card
  - Floating frosted dark glass availability card in the lower-right

## 2. Implemented Measurements (`1440×900` & `390×844`)

Measured in Google Chrome via Chrome DevTools against the production build (`npm run build -- --webpack`):

### Desktop (`1440×900`)
- **`.shell` max container width**: `1160px` (`margin-inline: 140px`, via `min(1160px, calc(100% - 5rem))`)
- **`.hero` size & shape**: `1160px × 528px` (`2.20:1`), `border-radius: 32px`, `margin-top: 56px`
- **Column split**: `638px` (`.hero-copy`) / `522px` (`.hero-image`) — exact `55.0% / 45.0%` (`minmax(0, 55fr) minmax(0, 45fr)`)
- **Portrait (`public/images/profile.webp`, `928 × 1200`)**: rendered `522px × 644.16px` (`height: 122%`, `top: -116.16px`, `bottom: 0px`), `grayscale(1) contrast(1.1)`. Accounting for the `138px` (`11.5%`) transparent headroom in `profile.webp`, the top of the hair breaks cleanly above the top edge of `.hero`.
- **`.availability` glass card**: `344px × 139.4px`, `right: 36px`, `bottom: 36px`, `border-radius: 20px`, `background-image: linear-gradient(135deg, rgba(65, 64, 71, 0.76), rgba(34, 33, 40, 0.8))`, `backdrop-filter: blur(20px)`, `border: 1px solid rgba(255, 255, 255, 0.22)`
- **Hero heading (`h1#hero-title`)**: Georgia serif, `56.8px`, `font-weight: 600`, `line-height: 59.64px` (`1.05`), `letter-spacing: -1.988px` (`-0.035em`), primary ink `rgb(21, 20, 25)` (`#151419`), second line `--soft-ink` (`#62636b`)
- **Technology strip**: All 7 monochrome icons + labels (`Python`, `TensorFlow`, `PyTorch`, `LangChain`, `FastAPI`, `scikit-learn`, `GitHub`) sit on one row directly beneath the hero and fit above the fold at `1440×900`.

### Mobile (`390×844`)
- **`.shell` width**: `358px` (`16px` side gutters; zero horizontal overflow)
- **`.hero` stacked layout**: `358px × 777.13px`, `1fr`, `border-radius: 22px`, `margin-top: 12.8px`
- **`.availability` card**: `326px × 139.4px`, centered with `left: 16px`, `right: 16px`, `bottom: 16px`, `border-radius: 20px`, `backdrop-filter: blur(20px)`
- **Navigation drawer**: Collapses cleanly to `#menu-toggle`, expands `.site-nav.is-open` on click, and closes on link activation or toggle press.

## 3. Refinements Applied During QA

1. **Hero proportions & vertical fit**: Adjusted `--max-width` from `1120px` to `1160px`, column split from `56fr / 44fr` to `55fr / 45fr`, and hero padding/spacing so `.hero` lands on `528px` height and keeps the hero + technology strip comfortably visible above the fold at `1440×900`.
2. **Portrait upward break**: Increased `.hero-image img` height from `113%` to `122%` so the visible hair extends above `.hero`'s top edge despite the `11.5%` transparent headroom in `public/images/profile.webp`.
3. **Serif heading weight & tracking**: Tuned `h1` from `700` / `-0.055em` to `600` / `-0.035em` for cleaner Georgia letterforms closer to the reference.
4. **Frosted glass blur restoration**: Removed the trailing `-webkit-backdrop-filter` override that caused LightningCSS to drop `backdrop-filter: blur(20px)` in the production bundle, restoring real `backdrop-filter: blur(20px)` on `.availability` over translucent `rgba(65, 64, 71, 0.76)`–`rgba(34, 33, 40, 0.8)` dark glass.
5. **Mobile availability centering & detail `h1` sizing**: Centered `.availability` (`left: 1rem; right: 1rem; width: auto;`) on mobile (`<= 767px`) and scaled `.detail-page h1` to `clamp(2.25rem, 6vw, 4.25rem)` for narrow viewports.
6. **Footer & social links**: Updated `components/Footer.tsx`, `components/SocialLinks.tsx`, `data/profile.ts`, and `app/globals.css` to remove the bottom nav links, title subtitle, and duplicate copyright line, displaying only `[JH] Junaidh Hamsa` alongside clickable `LinkedIn`, `GitHub`, and `junaidh0032@gmail.com` links.

## 4. Functional & Route Checks

- **Console & network**: `0` console errors; all static, font, image, and route requests returned HTTP `200` (or `304`).
- **Navigation links**: Verified `Home` (`/#home`), `About` (`/#about`), `Projects` (`/#projects`), `Skills` (`/#skills`), `Contact` (`/#contact`), and `Let's talk` (`/#contact`) on desktop and mobile.
- **Résumé download**: Verified `Download résumé` links to `/resume.pdf` with the `download` attribute and returns HTTP `200`.
- **Project detail pages**: Verified `/projects/careerpilotai`, `/projects/vidscribe`, and `/projects/my-parish-my-proud` all return HTTP `200`, render cleanly, and return to `/#projects` via `All projects`.
- **Contact disabled state**: Verified `Send Message` remains `disabled` (`cursor: not-allowed`, `opacity: 0.55`) with `"Email delivery requires configuration."` shown until `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` are configured.

## 5. Intentional & Remaining Differences vs. Reference

- **Original identity & AI/ML copy**: Uses `JH` / `Junaidh` / `Build Intelligent AI Solutions.`, AI/ML engineering highlights (`AI/ML`, `GenAI`, `Python`), and real technology icons (`Python`, `TensorFlow`, `PyTorch`, `LangChain`, `FastAPI`, `scikit-learn`, `GitHub`) rather than the reference's design-agency copy and fictional brand names.
- **Portrait framing**: Uses Junaidh's monochrome suit portrait (`public/images/profile.webp`, cropped symmetrically at the shoulders) rather than the reference's angled turtleneck portrait.
- **Truthful empty states & missing external links**: `Experience` contains only verified `B.Tech in Artificial Intelligence and Data Science`, `Certifications` renders `"No certifications listed."`, and project cards omit `GitHub` / `Live demo` buttons until real URLs are supplied.
- **Portfolio sections below the fold**: Includes full portfolio sections (`About Me`, `Technical Skills`, `Featured Projects`, `Education and Experience` / `Certifications`, `Contact`, and minimal `Footer`) in the same monochrome aesthetic.

## 6. Captured Screenshots

- [Desktop Hero (`1440×900`)](screenshots/desktop-hero-1440x900.png)
- [Desktop Full Page (`1440px`)](screenshots/desktop-full-1440.png)
- [Mobile Hero (`390×844`)](screenshots/mobile-hero-390x844.png)
- [Mobile Open Menu (`390×844`)](screenshots/mobile-menu-390x844.png)
- [Mobile Full Page (`390px`)](screenshots/mobile-full-390.png)
- [Project Detail (`CareerPilotAI`)](screenshots/project-detail-careerpilotai.png)
