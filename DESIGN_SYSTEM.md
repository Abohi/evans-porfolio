# Solomon / Evans Portfolio — Extracted Design System

> Source: Figma file `solomon-portfolio` (file key `8Kc2ZOb155imKucznGvuvV`).
> Extraction scope: initial discovery and asset collection only. No implementation work has been performed.

## Design files and frames

- Top-level pages:
  - `design system` (`0:1`)
  - `User interface` (`1:5`)
- Initial hero frame: `section 01/ hero screen/Evans` (`301:2`)
- Canonical hero canvas: `1440 × 1024 px`
- Hero side-inset: `120 px`
- Hero content width: `658 px`
- Hero portrait frame: `520 × 600 px`, positioned at `(800, 162)`
- Desktop navigation: `1200 × 54 px`, positioned at `(120, 23)`
- Technical strip: `1201 × 72 px`, positioned at `(120, 834)`

## Color palette

The following swatch values were sampled from the exported Figma color-system reference. Their semantic names below are inferred from visual grouping, not from verified Figma variable names.

| Token candidate              | HEX       | Usage observed or inferred                  |
| ---------------------------- | --------- | ------------------------------------------- |
| `--color-background-deepest` | `#070908` | Deepest dark background / repeated surface  |
| `--color-background-dark`    | `#0C0F0E` | Dark surface / technical or card surface    |
| `--color-background`         | `#111513` | Primary dark background candidate           |
| `--color-surface`            | `#161B18` | Surface candidate                           |
| `--color-surface-muted`      | `#1D2520` | Muted surface / border-adjacent candidate   |
| `--color-surface-raised`     | `#344039` | Raised surface candidate                    |
| `--color-border-muted`       | `#444B47` | Muted neutral border / divider candidate    |
| `--color-neutral-mid`        | `#69736D` | Mid neutral text or border candidate        |
| `--color-neutral-light`      | `#A8B0AA` | Light neutral candidate                     |
| `--color-text-primary`       | `#F2F5F2` | Primary light text                          |
| `--color-text-white`         | `#FFFFFF` | Pure white text                             |
| `--color-accent-green`       | `#B8FF5A` | Primary accent, availability dot, code icon |
| `--color-accent-cyan`        | `#63E6FF` | Cyan decorative glow / accent               |
| `--color-accent-purple`      | `#A78BFA` | Purple decorative glow / accent             |

Additional near-surface values visible in the export: `#0C0F0E`, `#111513`, `#161B18`, `#F5F8F5`. These should be treated as low-confidence swatches until verified by Figma context or actual screenshots.

### Verified hero accent usage

- Availability indicator and glow: `#B8FF5A`
- Code icon: `#B8FF5A`
- Primary profile contour: Cyan and purple glows (`#63E6FF`, `#A78BFA`)
- Primary light text: approximately `#F2F5F2` / `#FFFFFF`
- Main hero background: very dark black/green-black, approximately `#070908`–`#111513`

### Gradients

- Green glow ellipses: exact gradient stops and angles were not verified.
- Cyan glow: visible decorative radial/blur glow.
- Purple glow: visible decorative radial/blur glow.
- Portrait glow: image export contains a purple-green/cyan light treatment.
- No complete gradient definition or exact stops could be extracted from the discovery metadata.

## Typography

The typography reference identifies these hierarchy names:

- Display
- H1
- H2
- H3
- H4
- Body large
- Body
- Small
- Caption
- Technical

The type reference export uses a heavy, geometric sans-serif appearance. Exact font family, weight, line-height, letter-spacing, and text-transform values were **not exposed** by metadata search and remain unverified.

### Verified copy and hierarchy from the hero

- Logo: `EVANS ABOHI`, 20 px frame height
- Availability label: `AVAILABLE FOR OPPORTUNITIES`
- Hero name: `Hi, I'm Evans.`
- Hero title:
  - `Senior Software Engineer`
  - `Mobile Engineering · Backend Development · AI Engineering`
- Intro: `Building reliable software across mobile, backend systems and emerging AI-powered applications.`
- Primary action: `Projects`
- Secondary action: `Download CV`
- Navigation: `Work`, `Projects`, `About`, `Blog`
- CTA: `Let’s talk`
- Technical labels: `DART`, `KOTLIN`, `JAVA`, `PYTHON`
- Scroll cue: `SCROLL TO EXPLORE`

### Unverified typography values

Do not invent exact font metrics. Verify against the first screenshot and later implementation references:

- Font family
- Display/H1/H2/H3/H4 sizes
- Font weights
- Line heights
- Letter spacing
- Text transforms
- Mobile type scaling
- Font file source or local font license

## Layout and spacing

- Desktop artboard: `1440 × 1024 px`
- Desktop content max-width: `1200 px`
- Desktop horizontal inset: `120 px`
- Navigation top inset: `23 px`
- Hero content top inset: approximately `167 px`
- Hero gap between availability and title content: `60 px`
- Hero action height: `48 px`
- Hero action widths:
  - Projects: approximately `123 px`
  - Download CV: approximately `155 px`
- Hero action gap: approximately `32 px`
- Portrait card: `520 × 600 px`
- Portrait corner radius: appears rounded, exact radius unverified
- Availability pill height: `28 px`
- Navigation height: `54 px`
- Navigation CTA height: `42 px`
- Technical strip height: `72 px`
- Scroll cue: `125 × 54 px`

Tablet and mobile grids are represented as top-level design-system frames:

- Tablet frame: `744 × 1133 px`
- Mobile frame: `390 × 844 px`

Exact responsive breakpoints and layouts were not exposed and remain unverified.

## Component conventions observed in the hero

### Navigation

- Wide desktop container, 1200 px
- Logo lockup at the left
- Center navigation group
- Rounded dark container
- Active navigation item marked by a small dot below
- Right-side outlined CTA

### Availability badge

- Small green status dot
- Uppercase text
- Rounded container
- Typical hero and portrait-caption variants

### Primary button

- Height: `48 px`
- Rounded corners
- Bright/solid foreground treatment
- Projects label plus arrow icon

### Secondary button

- Height: `48 px`
- Outlined or dark treatment
- Download label plus download icon

### Portrait card

- `520 × 600 px`
- Portrait image fills/card overlays
- Left code stack in green text
- Top-right download icon
- Bottom availability caption
- Decorative colored glows behind and around image

### Technical strip

- Full-width dark rounded strip
- Four evenly distributed technical entries
- Icon plus uppercase label

## Local assets

### Portrait images

- `src/assets/images/evans-hero.png`
  - Exported portrait source, `896 × 1200 px`
  - The visible subject and source image are suitable for the portrait implementation.
- `src/assets/images/evans-hero-alt.png`
  - Small raw-image export, `224 × 300 px`
  - Low-resolution fallback/reference only.
- `src/assets/images/evans-hero-render.png`
  - Exported hero portrait render, `1040 × 1200 px`
  - Includes more of the composed portrait/hero presentation.

### Design-system reference exports

- `src/assets/images/color-system.png`
- `src/assets/images/typography-system.png`

### Extracted SVG assets

- `src/assets/icons/figma-asset-1.svg` — code icon, `24 × 24`, fill `#B8FF5A`
- `src/assets/icons/figma-asset-2.svg` — small glowing green status dot, `16 × 16`
- `src/assets/icons/figma-asset-3.svg` — large decorative green glow SVG, but image metadata labels this as a purple glow; `740 × 740`, visually opaque values require review

The asset structure also contains empty directories:

- `src/assets/fonts/`
- `src/assets/logos/`

## Font information

No font family or font files could be verified from the available discovery metadata. No font files were exported.

Do not assume a named family such as Inter or include remote font imports until a font is identified from the design or explicit screenshot evidence.

## Missing / unverified information

- Exact HEX values for all local and library variable tokens
- Hover and active button colors
- Focus and disabled states
- Shadows
- Exact border radii
- Exact font family and complete typography metrics
- Font files
- Logo asset file
- Download CV file URL
- Project screenshots and full project assets
- Blog, Work, Projects, and About page asset inventory
- Explicit mobile and tablet component layouts
- Exact navigation spacing and dividers
- Exact button border and fill treatments
- Exact decorative glow blur radii and gradients
- Footer and all lower-page assets not present in the initial selected frame

## Extraction status

Successfully completed:

- Figma MCP connection established
- Initial design discovery
- Hero frame structure documented
- Desktop canvas and key component dimensions documented
- Design-system and typography frame presence identified
- Portrait source assets downloaded
- Color, typography, and glow reference exports downloaded
- Available code/status/glow SVG assets downloaded
- Asset folders organized

Not successfully extracted or verified:

- Complete project asset inventory
- Complete local Figma variable values
- Local font files
- Exact component state styles
- Lower-page screenshots/assets

Figma MCP will not be used again unless explicitly authorized for additional extraction.

## Additional extracted portfolio pages

### Featured Projects

- Frame: `selected work section/evans` (`308:878`)
- Canvas: `1440 × 912 px`
- Heading: `Featured Projects`
- Intro: `A selection of projects that demonstrate my expertise in full-stack development and modern DevOps practices.`
- Card frame one: `312:973`, `588 × 323 px`, at `(120, 341)`
- Card frame two: `312:987`, `588 × 323 px`, at `(733, 339)`
- View All button: approximately `124 × 44 px`, at `(1190, 737)`
- Individual case-study assets and project screenshots were not exported because the MCP call limit was reached.

### Core Technical Skills

- Frame: `core technical skill` (`314:1062`)
- Canvas: `1440 × 1395 px`
- Heading: `CORE TECHNICAL SKILLS`
- Intro: `Comprehensive expertise across modern development stack with focus on scalable mobile applications`
- Main infrastructure canvas: `1200 × 927 px`, at `(120, 306)`
- The section uses a grid/canvas structure with six or more information nodes and decorative glow layers.
- Exported frame: `src/assets/images/core-skills-section.png`
- Extracted skill SVG directory: `src/assets/icons/core-skills/`
- Eleven numbered SVG exports are available locally as `skill-1.svg` through `skill-11.svg`.
- Node categories observed:
  - `01 LANGUAGE`: Dart, Kotlin, Java
  - `02 MOBILE DEVELOPMENT`: Flutter, Android SDK, Jetpack Compose
  - `03 BACKEND & PERSISTANCE`: Spring Boot, JPA, Hibernate
  - `05 APIs & DATA INTEGRATION`: REST API integration, GraphQL, DIO
  - `06 PLATEFORM INTEGRATION`: Payment SDKs, POS integration, Method Channel
  - `07 TESTING`: Unit testing, Integration testing, Mockk

### About

- Frame: `About` (`317:1221`)
- Canvas: `1440 × 1316 px`
- Heading: `BEYOND THE WORK`
- Main statement: `Building reliable software across mobile, backend systems and emerging AI-powered applications.`
- Body copy begins with `Evans Sunny Abohi, is a Senior Software Engineer...`
- Metadata:
  - Based in: `Nigeria`
  - Focus: `Mobile Engineering · Backend Development · AI Engineering`
- Exported frame: `src/assets/images/about-section.png`
- Portrait exports:
  - `src/assets/images/evans-about.png`
  - `src/assets/images/evans-about-alt.png`
- Small about SVG exports: `src/assets/icons/about/`

### All Projects

- Frame: `All projects` (`333:1278`)
- Canvas: `1440 × 1651 px`
- Heading: `ALL PROJECTS`
- Project cards observed:
  - MonieBook Register — `The Smart Casheir POS app`
  - Pouchii Schools — `Digital wallet mobile app`
  - VecApp
  - Timart App
- Shared technology tags observed: Dart, Java, Kotlin
- Project screenshot assets are empty/unnamed in the metadata and were not successfully exported due to the MCP call limit.
- The page does not provide sufficiently verified app-store URLs in the frame metadata.

### Contact

- Frame: `Contact` (`349:1438`)
- Canvas: `1440 × 956 px`
- Heading: `Let's Work Together`
- Intro: `Ready to bring your next project to life? Let's discuss how my expertise in full-stack development`
- Contact details:
  - Email: `abohievanson@gmail.com`
  - Phone: `08161230058`
  - Location: `Lagos, Nigeria`
- Form fields:
  - Name
  - Email
  - Subject
  - Message
  - Send Message button
- Exported frame: `src/assets/images/contact-section.png`
- Decorative and input-icon SVG exports were requested, but the MCP assets stopped returning after the free-plan call limit. Reuse the remaining icons from the local Lucide set or re-export only if explicitly authorized.

## Updated asset inventory

Successfully downloaded from the additional page discovery:

- `src/assets/images/core-skills-section.png`
- `src/assets/images/about-section.png`
- `src/assets/images/evans-about.png`
- `src/assets/images/evans-about-alt.png`
- `src/assets/images/contact-section.png`
- `src/assets/icons/core-skills/skill-1.svg` through `skill-11.svg`
- `src/assets/icons/about/about-1.svg`
- `src/assets/icons/about/about-2.svg`
- `src/assets/icons/about/about-3.svg`

## Additional missing assets

- Featured Projects case-study screenshots
- All Projects case-study screenshots
- MonieBook Register app screenshot
- Pouchii Schools app screenshot
- VecApp app screenshot
- Timart App app screenshot
- See App external links
- Contact icon SVG exports whose URLs expired or were blocked
- Explicit project card hover states
- Mobile and tablet layouts for the additional frames
