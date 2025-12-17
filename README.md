## Digital Studio – Interactive Home Page

### Setup Instructions
- **Install dependencies**:
  - `npm install`
- **Run the development server**:
  - `npm run dev`
- **Build for production**:
  - `npm run build`
- **Preview the production build**:
  - `npm run preview`

> Requires Node.js and npm installed locally. The project uses Vite + React with SCSS.

### Project Structure
- **`src/`**
  - **`main.jsx` / `index.js`**: Vite + React entry, mounts the app.
  - **`App.jsx`**: Root layout wiring together header, hero, services, case studies, about, testimonials, CTA, and footer, plus global GSAP setup and smooth scrolling.
  - **`components/`**:
    - `Header`: fixed navigation, theme toggle, mobile menu.
    - `Hero`: 3D Three.js hero canvas + primary message and CTAs.
    - `Services`: 3D-style carousel of services with interactive cards.
    - `CaseStudies`: featured projects grid with hover and scroll animations.
    - `About`: studio description and counters.
    - `Testimonials`: testimonial cards, auto-rotation, and metrics.
    - `CTA`: call-to-action banner driving visitors to contact.
    - `Footer`: simple footer links and credits.
    - `ThemeToggle`: dark/light theme switch used in the header.
  - **`contexts/ThemeContext.jsx`**: global theme state (dark/light) using React context and `data-theme` attributes.
  - **`styles/`**:
    - `base.scss`: global tokens (colors, typography, layout) and resets.
    - `global.scss`: imports all section partials and wires styling.
    - Section partials: `hero.scss`, `services.scss`, `cases.scss`, `about.scss`, `testimonials.scss`, `cta.scss`, `footer.scss`, `header.scss`, `utilities.scss`.

### Animation Overview (GSAP Usage)
- **Global**:
  - `App.jsx`: fades in `main` on page load and registers `ScrollTrigger`. Cleans up all `ScrollTrigger` instances on unmount.
- **Header**:
  - `Header.jsx`: uses GSAP to slide the header in from the top with fade-in on initial load.
- **Hero**:
  - `Hero.jsx`: animates the hero container (`rootRef`) into view (opacity + translateY) after the Three.js scene is mounted.
- **Services**:
  - `Services.jsx`: scroll-triggered entrance animation for the carousel wrapper; hover micro-interactions on cards, icons, and feature tags (lift, scale, shadow).
- **Case Studies**:
  - `CaseStudies.jsx`: scroll-triggered fade + lift for the whole section and staggered entrance for individual project cards; hover elevation and thumbnail zoom.
- **Testimonials**:
  - `Testimonials.jsx`: scroll-triggered fade + lift for the section; per-card GSAP entrance and optional auto-rotate that fades/scales between quotes on desktop.
- **CTA & Theme Toggle**:
  - `CTA.jsx`: scale/opacity entrance animation and subtle pulsing for the main CTA button.
  - `ThemeToggle.jsx`: pop-in animation on mount and small scale "press" animation on toggle.

All scroll-based animations use `ScrollTrigger` and are cleaned up on unmount to avoid memory leaks.

### Three.js Scene Description
- **Location**: `src/components/Hero.jsx`.
- **Scene setup**:
  - Creates a `THREE.Scene` with a **PerspectiveCamera** (FOV 45, aspect based on canvas, near 0.1, far 1000) at position `(0, 0, 3.4)`.
  - Uses a `THREE.WebGLRenderer` with antialiasing and alpha, and caps pixel ratio to `<= 2` for performance.
- **Lighting**:
  - `HemisphereLight` for soft sky/ground lighting.
  - `DirectionalLight` positioned at `(5, 5, 5)` to provide a clear key light.
- **Geometry & materials**:
  - **Main object**: `IcosahedronGeometry(1, 5)` with `MeshStandardMaterial` in a cyan accent color (`0x6dd3ff`), moderate metalness/roughness, and a subtle emissive tint.
  - **Particles**: buffer geometry with ~150 randomly placed points around the hero object, using `PointsMaterial` for a subtle particle field.
- **Interaction & animation**:
  - `requestAnimationFrame` loop rotates the sphere and gently adjusts position based on pointer movement (tracked with `pointermove`), while the particle cloud rotates slowly.
  - Debounced `resize` listener keeps the renderer and camera aspect in sync with layout changes.
- **Lifecycle**:
  - On cleanup, removes event listeners, cancels the RAF loop, disposes controls and renderer, clears the scene, and empties the canvas container.

### Design Decisions & Tools
- **Design goals**:
  - Modern, slightly futuristic visual language using gradients, glassy cards, and a 3D hero object.
  - Dark-first theme with full light-mode support driven by CSS variables and a React theme context.
  - Motion used to enhance clarity and focus (scroll reveals, micro-interactions) instead of gratuitous animation.
- **Key tools/libraries**:
  - **React + Vite** for application structure and tooling.
  - **SCSS** for modular styling and design tokens.
  - **GSAP + ScrollTrigger** for robust animation control.
  - **Three.js** for interactive hero 3D visualization.
  - **jQuery** (limited use) for smooth-scroll anchor behavior.

### Future Improvements
- **Design system**:
  - Consolidate colors, typography, spacing, and radius values into a more explicit design token layer for easier sharing with design tools.
  - Add more text styles (eyebrow, caption, overline) and standardize usage across components.
- **Accessibility & motion**:
  - Add a `prefers-reduced-motion` mode to reduce or disable non-essential animations and auto-rotation.
  - Continue auditing contrast in light mode and ensure all interactive elements have visible focus states.
- **Performance & 3D**:
  - Offer a static hero fallback (image) for low-powered devices or when WebGL is unavailable.
  - Consider adaptive Three.js detail (lower subdivisions or particle count) on small screens.
- **Content & structure**:
  - Expand case-study content (metrics, industries, roles) and add a "Process" section to better explain how the studio works.
  - Integrate more explicit calls-to-action inside case studies and testimonials for conversion-focused flows.

