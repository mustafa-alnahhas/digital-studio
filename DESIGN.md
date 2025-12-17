## Digital Studio – Design System & Interaction Spec

### Typography
- **Base font family**: `'Poppins', system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` (set on `body` and reused for headings and paragraphs).
- **Headings**:
  - **Global headings** (`h1–h6`): Tight line-height \(1.2\), bold, using `Poppins`.
  - **Section titles** (`section h2`): `clamp(1.8rem, 3vw, 2.5rem)`, `font-weight: 700`, color `var(--text-secondary)` for strong contrast.
  - **Hero headline** (`.headline`): `clamp(2.5rem, 4.4vw, 3.5rem)`, heavy weight and gradient-filled text to act as the primary brand statement.
  - **Testimonials header**: similar gradient text treatment for visual hierarchy.
- **Body text**:
  - **Paragraphs** (`p` and `.sub`): font-size around `1rem–1.1rem`, line-height ~1.6, using `var(--muted)` or `var(--text-primary)` depending on importance.
  - **Muted / supporting copy** (`.services-subtitle`, `.testimonials-subtitle`, `.stat-label`): color `var(--text-muted)` and smaller sizes for hierarchy.
- **Numbers & stats**:
  - **Stats** (`.stat-number`): large (`~2.2rem`), bold, gradient-filled to tie into accent colors and communicate importance.

### Color System
- **Theming model**: CSS custom properties on `:root` and `[data-theme="dark"]` for dark mode (default) and `[data-theme="light"]` for light mode, toggled via the `ThemeContext` + `ThemeToggle`.
- **Core variables (dark theme)**:
  - **Backgrounds**:
    - `--bg`: `#0b0f14` (main background).
    - `--bg-secondary`: `#071018` (section contrast).
    - `--card`: `#0f1720` (cards, panels).
  - **Text**:
    - `--text-primary`: `#ecf0f3` (main body text).
    - `--text-secondary`: `#fff` (headlines / emphasized text).
    - `--text-muted` / `--muted`: `#9aa6b2` (subtitles, helper text).
  - **Accents**:
    - `--accent`: `#6dd3ff` (primary accent, also used in Three.js hero material).
    - `--accent-2`: `#9b6dff` (secondary accent for gradients).
  - **Surfaces & depth**:
    - `--border`, `--border-light`: subtle white-alphas for dividers and outlines.
    - `--shadow`, `--shadow-light`: soft black alphas for elevation and hover.
- **Light theme overrides**:
  - Backgrounds become white / light grey (`--bg: #ffffff`, `--bg-secondary: #f8f9fa`).
  - Text becomes dark (`--text-primary: #1a1a1a`, `--text-secondary: #000000`).
  - Muted text shifts to neutral grey (`--text-muted: #6b7280`).
  - Accents adapt to a more brand-like blue and purple (`--accent: #0066cc`, `--accent-2: #7c3aed`).
- **Section backgrounds**:
  - **Body**: large vertical gradient from `--bg` to `--bg-secondary`.
  - **Hero canvas** and **services/testimonials sections**: use complementary gradients for subtle separation without harsh bands.
- **Usage principles**:
  - Primary actions (`.btn.primary`) use a `var(--accent)` → `var(--accent-2)` gradient, always on dark text for legibility.
  - Secondary actions and cards use `--card`/`--card-hover` with borders derived from `--border` to maintain consistency across themes.

### Iconography
- **Types of icons**:
  - **Emoji icons** for services (`services` data): `🌐`, `🎨`, `✨`, `🎬`, `🔮` displayed inside `.item-icon` and `.indicator-icon` for a playful, approachable feel.
  - **SVG line icons**:
    - Navigation chevrons in the services carousel controls (left/right arrows).
    - "View case" arrows in case studies.
    - Quote glyph in testimonials (`.quote-icon`) with gradient fill tied to `--accent` and `--accent-2`.
    - Header brand underline and nav-link underline using CSS-only shapes with gradients.
  - **Theming icons**:
    - Theme toggle thumb swaps between a **moon** (dark mode) and **sun** (light mode) SVG for clear state indication.
- **Styling rules**:
  - Icons are usually sized between `1.2rem` and `3.5rem` depending on hierarchy (e.g., `.item-icon` in services is large and center-aligned).
  - Most icons receive subtle **drop shadows** to lift them off the background.
  - SVG icons inherit `currentColor`, so they automatically respond to theme and state color changes.

### Interaction Design
- **Navigation & layout**:
  - **Fixed header** (`.site-header`) that reacts to scroll (`.scrolled` state) with increased backdrop blur, subtle shadow, and slight padding change for a compact feel on scroll.
  - **Smooth scrolling**:
    - CSS: `html { scroll-behavior: smooth; scroll-padding-top: 80px; }` to accommodate fixed header offset.
    - jQuery: custom `animate` for anchor links to target sections with an offset (`-80px`) for precise positioning.
  - **Responsive menu**:
    - Mobile nav slides down with a keyframed animation (`slideDown`), toggled via `nav-toggle` button.
    - Click-outside behavior closes the menu for better usability.
    - Theme toggle remains accessible in the header on all breakpoints.
- **Buttons & CTAs**:
  - Primary buttons feature elevation and subtle lift on hover (`translateY(-2px)` + shadow).
  - Ghost buttons rely on border and background shifts (`.btn.ghost`) for low-emphasis actions.
  - CTA section (`CTA.jsx`) pulses the primary button using GSAP to draw attention without being distracting.
- **Cards & lists**:
  - Services carousel cards respond with scale, elevation, icon tilt, and feature-tag lift on hover.
  - Case study cards have hover elevation and thumbnail scale, with a corner icon that reinforces the forward/diagonal motion of their arrows.
  - Testimonial cards respond with hover elevation, gradients, and star hover scale-up for small, delightful feedback.
- **Accessibility**:
  - Clear `aria-label`s on hero visualization, navigation, carousel controls, and call-to-action buttons.
  - Focus-visible outlines (`.testimonial-card:focus-within`) and semantic sectioning for screen readers.
  - Theme toggle exposes clear ARIA labels describing the toggle target state (dark vs light).

### Motion Design Principles (GSAP & CSS)
- **Overall philosophy**:
  - Animations are used to **guide attention**, **communicate hierarchy**, and **add delight**, but always remain soft and quick (durations mostly `0.3–1s`, ease-out curves).
  - Animations are **interruptible** and cleaned up on unmount (GSAP contexts, `ScrollTrigger` kill/refresh, requestAnimationFrame cancelation).
- **Page-level motion**:
  - App entry: main content (`"main"`) fades in from opacity `0` with a slight delay, setting the tone of smoothness.
  - Header: slides in from the top on load (`y: -20`, opacity `0` → `1`) to emphasize the brand without being jarring.
- **Scroll-based motion (ScrollTrigger)**:
  - **Services section**: container fades in and moves up as it enters the viewport; this draws focus to the 3D carousel.
  - **Case studies section**:
    - Section itself animates from opacity `0` and `y: 60`.
    - Cards stagger into view (`stagger: 0.2`), creating a cascade effect that guides reading order.
  - **Testimonials**:
    - Section container animates up and in on scroll.
    - Individual testimonial cards animate in sequence with `back.out(1.2)` for a subtle "spring".
  - All `ScrollTrigger` instances are cleaned via `ScrollTrigger.getAll().forEach(trigger => trigger.kill())` or GSAP context `.revert()` calls.
- **Micro-interactions**:
  - **Services carousel**:
    - Hover: card lifts (`y: -14`, `scale: 1.05`) with stronger shadow; icon bounces up and tilts; feature tags rise and become fully opaque.
    - Carousel rotation is controlled via state-driven `rotateY` transforms; on mobile, swipe gestures rotate the wheel.
  - **Case studies**:
    - Hover on card lifts it and scales the thumbnail.
  - **Testimonials**:
    - Stars scale up slightly on hover to give interactive feedback.
    - Cards have a subtle perpetual `float` keyframe animation (staggered per card) to avoid a static grid.
  - **Theme toggle**:
    - Initial mount: small pop-in animation using GSAP `back.out`.
    - On toggle: thumb scales down/up briefly to reinforce the click interaction.
- **Auto-rotation / timed motion**:
  - Testimonials auto-rotate on desktop only, fading and scaling testimonials in and out every 5 seconds for ambient variation.
  - This is implemented via GSAP `to` calls updating opacity and scale based on the active index.

### Three.js Hero Scene
- **Scene composition**:
  - One **Three.js scene** with:
    - **Hemisphere light** for ambient sky/ground lighting.
    - **Directional light** simulating a key light from the front-right.
    - **Icosahedron geometry** (`THREE.IcosahedronGeometry(1, 5)`) acting as the hero object, scaled slightly below 1.
    - **Points cloud** of ~150 particles distributed randomly around the object, using `THREE.PointsMaterial` with a small size and partial transparency.
  - The hero canvas container (`.hero-canvas`) is a 420px-tall rounded rectangle with a gradient background and shadow, housing the WebGL renderer.
- **Camera & renderer**:
  - Perspective camera with FOV 45, aspect derived from canvas width/height, near/far planes `0.1` and `1000`.
  - Camera positioned at `(0, 0, 3.4)` for a medium-close "product shot".
  - Renderer configured with:
    - `antialias: true`, `alpha: true`, `powerPreference: "high-performance"`.
    - Pixel ratio clamped to `Math.min(window.devicePixelRatio, 2)` for performance.
    - Resize handling with debounce to keep aspect ratios correct on layout changes.
- **Material & color**:
  - `MeshStandardMaterial` with:
    - Base color `0x6dd3ff` (aligned with `--accent`).
    - Moderate `metalness` and `roughness` for a semi-gloss, techy look.
    - Low `emissive` component to add depth without overpowering lighting.
- **Motion & interaction**:
  - Continuous rotation of the sphere, combined with **mouse-based offset**:
    - Horizontal rotation around `y` and slight vertical tilt with `mouse.y`.
    - Position interpolation towards mouse influence for a smooth, floating feel.
  - Points cloud rotates slowly around `y` (`t * 0.02`) to create ambient motion.
  - Pointer movement is tracked via `pointermove` on `window` and mapped to normalized device coordinates using the renderer’s bounding rect.
- **Lifecycle & performance**:
  - Scene is initialized after a short timeout to ensure accurate dimensions.
  - On cleanup:
    - `requestAnimationFrame` loop is cancelled.
    - Event listeners (pointermove, resize) are removed.
    - Controls, renderer, and scene are disposed/cleared to prevent leaks.
  - The hero container itself is GSAP-animated from opacity `0` and `y: 30` into place for an integrated canvas + copy entrance.

### Project Structure (Design-Relevant)
- **`src/`**:
  - **`components/`**:
    - `Header`, `Hero`, `Services`, `CaseStudies`, `About`, `Testimonials`, `CTA`, `Footer`, `ThemeToggle` – each section encapsulates its markup, local logic, and GSAP hooks.
  - **`contexts/ThemeContext.jsx`**:
    - Centralized theme logic (dark/light), providing `isDarkMode` + `toggleTheme` used by `ThemeToggle` and CSS `[data-theme]` attributes.
  - **`styles/`**:
    - `base.scss`: core variables, reset, typography, layout primitives.
    - `global.scss`: imports all section styles.
    - Section-specific partials (`hero.scss`, `services.scss`, `cases.scss`, `testimonials.scss`, `header.scss`, `about.scss`, `cta.scss`, `footer.scss`) define visual layout and decoration per component.
    - `utilities.scss`: utility classes and small helpers (spacing, layout tweaks).

### Design Decisions & Tools
- **Design goals**:
  - Communicate **digital craftsmanship** with a modern, slightly futuristic aesthetic: gradients, glassmorphism hints, and a 3D hero.
  - Maintain **readability and contrast** in both dark and light themes via a robust tokenized color system.
  - Use **motion and 3D** to differentiate the brand while keeping content scannable and performant.
- **Tools & libraries**:
  - **React** for composable UI.
  - **Vite** for fast dev/build tooling.
  - **SCSS** for structured styling, variables, and partials.
  - **GSAP + ScrollTrigger** for robust, easily controlled animations.
  - **Three.js** (+ `OrbitControls`) for the hero 3D visualization.
  - **jQuery** is used only for smooth-scroll anchors, kept minimal by design.

### Future Improvements
- **Design system & tokens**:
  - Extract typography scale, spacing, and color tokens into a consistent token file (e.g., `tokens.scss` or JSON for design tools).
  - Add more granular text styles (eyebrow, caption, overline) for case studies and meta information.
- **Accessibility & motion preferences**:
  - Respect `prefers-reduced-motion` by reducing / disabling non-essential GSAP and CSS keyframe animations.
  - Ensure focus states on all interactive elements are visually clear in both themes.
- **Iconography**:
  - Replace emoji icons with a consistent custom or system icon set for better visual cohesion and localization.
  - Add alt text and ARIA labels where icons are the only affordance.
- **Three.js scene**:
  - Offer a static fallback image for very low-powered devices.
  - Consider reducing geometry detail on small screens or when FPS drops.
  - Optionally tie hero animation to scroll or time-of-day themes for extra storytelling.
- **Content & layout**:
  - Add more explicit case-study metadata (industry, metrics, duration) and surface them visually.
  - Introduce a dedicated "Process" or "How we work" section with timeline or steps for a fuller narrative.


