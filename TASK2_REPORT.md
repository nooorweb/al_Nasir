# Task 2 - Theme implementation report

Date: 4 December 2026 (Asia/Karachi).

The requested theme was applied directly in `D:/Al Nasir`, following the latest instruction. The project retains Next.js Pages Router and Tailwind 3. No Git repository, commits, remote, push or deployment were created for this working project. ALQASIM was used as a read-only reference.

Publication note: Git publication to `https://github.com/nooorweb/al_Nasir.git`, branch `main`, was requested after Task 2 verification. The no-Git statements below describe the state when that verification was completed.

## 1. Baseline errors and results

The install and build were completed before application source changes.

| Check | Result | Evidence |
| --- | --- | --- |
| `npm install --no-audit --no-fund` in the current project | Passed, exit 0; dependencies up to date | [Install log](verification/original-baseline-install.log) |
| `npm run build` before theme edits | Passed, exit 0 | [Baseline build log](verification/original-baseline-build.log) |
| Baseline build errors | None | Build exit status 0 |
| Baseline warning | Browserslist reports that `caniuse-lite` data is 12 months old | Baseline build log |

PowerShell wraps the native Browserslist warning in a `NativeCommandError` record in the saved output; Next.js still compiled and completed successfully with exit 0. The warning also appears in the final build. The Browserslist database was left at the existing locked version.

The temporary-copy baseline logs from the earlier instruction are also retained under `verification/baseline-*`. Git commits were omitted after the latest instruction explicitly requested no Git repository.

## 2. Theme applied

The CSS variables in [styles/globals.css](styles/globals.css) are the single definition of the palette. RGB channels allow Tailwind opacity modifiers while preserving the requested exact colors.

| Token | Exact color |
| --- | --- |
| Primary | `#1E65DB` |
| Primary light | `#2C7AFF` |
| Navy | `#1A2D62` |
| Accent | `#FEC961` |
| Surface | `#F8FAFF` |
| Body | `#555555` |
| Border | `#EEEEEE` |
| Card border | `#EEF2F6` |

- Lexend weights `300, 400, 500, 600, 700` are loaded through `next/font/google`. Poppins/Inter imports and inline font overrides were removed from application code.
- Primary buttons are blue/white with navy hover. Secondary buttons are white with blue borders. The shared Button component also provides an accent variant with navy text on gold. Buttons use pill shapes.
- Shared cards are white, with a 10px radius, 1px `#EEF2F6` border and `0 10px 30px -5px rgba(26,45,98,0.07)` shadow.
- SectionTitle provides responsive navy headings, optional existing uppercase labels and descriptions. The label is optional so new marketing copy is not introduced.
- Section spacing is 56px below 768px and 80px from 768px upward.
- Footer styling is navy/white with gold hover and focus. Gold text is confined to dark hero/footer surfaces; gold badges use navy text.
- Visible keyboard focus, reduced-motion CSS/Framer settings, modal focus trapping/return and Escape handling were added.
- Homepage dynamic Tailwind color construction was replaced with static token classes.
- Inactive carousel slides no longer intercept the visible slide's pointer events. This was caught by the mobile interaction check.
- The Global Academy redirect was removed from `vercel.json`.
- Page copy, branding text, route files, images and fee data were retained. No Bootstrap dependency or Purdue stylesheet was added.

## 3. Source files changed

33 existing source/config files were modified, plus the new SectionTitle component.

| File | Change |
| --- | --- |
| [components/AdmissionButton.jsx](components/AdmissionButton.jsx) | Token colors, pill admission CTA and accent badge. |
| [components/Button.jsx](components/Button.jsx) | Shared primary/secondary/accent pill variants; forwards existing link click handlers. |
| [components/CounterSection.jsx](components/CounterSection.jsx) | Shared SectionTitle, tokens, section spacing and reduced-motion counters. |
| [components/CourseCard.jsx](components/CourseCard.jsx) | White tokenized card, border/radius/shadow, price/link colors and pill detail link. |
| [components/CourseGrid.jsx](components/CourseGrid.jsx) | Token-based empty/error text colors. |
| [components/CourseSkeleton.jsx](components/CourseSkeleton.jsx) | Shared white card styling and neutral loading colors. |
| [components/EnrollmentForm.jsx](components/EnrollmentForm.jsx) | Inherited Lexend, token styling, pill submit CTA, dialog semantics, focus trap/return and Escape handling. |
| [components/FacultyHighlights.jsx](components/FacultyHighlights.jsx) | Shared SectionTitle, card treatment and token-based decorative gradients. |
| [components/Footer.jsx](components/Footer.jsx) | Navy background, white text, gold hover/focus; descriptive map iframe title. |
| [components/Hero.jsx](components/Hero.jsx) | Token-based alternate hero/button styling. |
| [components/ImageCarousel.jsx](components/ImageCarousel.jsx) | Token styling, mobile fit, labeled dots, reduced-motion autoplay/progress and inactive-slide pointer handling. |
| [components/MOUSection.jsx](components/MOUSection.jsx) | Shared SectionTitle, white card and token CTA/section spacing. |
| [components/Navbar.jsx](components/Navbar.jsx) | Token styling, responsive menu visibility and accessible toggle state. |
| [components/TeacherCard.jsx](components/TeacherCard.jsx) | Shared white card and token colors. |
| [data/aboutCarousel.js](data/aboutCarousel.js) | Token-based badge decoration only; slide copy retained. |
| [data/features.js](data/features.js) | Theme token names only. |
| [data/foundation.js](data/foundation.js) | Theme token names only. |
| [pages/_app.js](pages/_app.js) | Lexend weights 300-700 through next/font and shared reduced-motion configuration. |
| [pages/about.tsx](pages/about.tsx) | Surface background, shared headings, white cards and token styling. |
| [pages/ceo.jsx](pages/ceo.jsx) | Shared headings, card styling, spacing and token colors. |
| [pages/contact.jsx](pages/contact.jsx) | Surface background, shared heading, white cards, token fields and pill submit styling. |
| [pages/courses/\[id\].jsx](pages/courses/%5Bid%5D.jsx) | Tokenized detail panels, fees display styling, pill enrollment controls and inherited font. |
| [pages/courses/index.jsx](pages/courses/index.jsx) | Shared headings, accent/navy admission notice and reduced-motion state. |
| [pages/index.jsx](pages/index.jsx) | Shared headings/cards/spacing, token CTAs and static feature color classes. |
| [pages/mou-details.jsx](pages/mou-details.jsx) | Token colors, type weights and section spacing. |
| [pages/register.jsx](pages/register.jsx) | Token styling and shared card/spacing; approval content retained. |
| [pages/teachers/\[id\].jsx](pages/teachers/%5Bid%5D.jsx) | Token-based profile/error styling; existing lookup logic retained. |
| [pages/teachers/index.jsx](pages/teachers/index.jsx) | Tokenized heading/body styling and spacing. |
| [pages/verification.jsx](pages/verification.jsx) | Surface background, shared cards and token styling; verification logic retained. |
| [pages/verify/\[enrollmentNumber\].jsx](pages/verify/%5BenrollmentNumber%5D.jsx) | Surface background, shared cards and token styling; route behavior retained. |
| [styles/globals.css](styles/globals.css) | Single color/token source, common component styles, visible focus and reduced-motion CSS. |
| [tailwind.config.js](tailwind.config.js) | Maps semantic CSS variables, card styles and responsive section spacing into Tailwind 3. |
| [vercel.json](vercel.json) | Removed the globalacademy.com.pk host redirect. |
| [components/SectionTitle.jsx](components/SectionTitle.jsx) (new) | Reusable optional uppercase label, navy heading and description with responsive sizing. Existing copy is reused. |

The root `package.json` and `package-lock.json` are unchanged. Installed application versions were checked against the lockfile: Next.js `15.5.7`, React/React DOM `19.2.1`, Tailwind `3.4.18`.

Verification artifacts include:
- [verification/content-check.cjs](verification/content-check.cjs), [verification/content-baseline.json](verification/content-baseline.json): assertions for existing content phrases, route filenames and the complete course/fee data file.
- [verification/screenshots.cjs](verification/screenshots.cjs): screenshot and browser interaction checks.
- [verification/browser-results.json](verification/browser-results.json), [verification/browser-run.log](verification/browser-run.log): final browser evidence.
- Install/build logs, source checksums and the ten PNGs under `verification/`.

Playwright is isolated under `verification/browser-tools/node_modules/` for screenshot tooling. Application dependencies were restored with `npm ci --no-audit --no-fund` after browser tooling setup. It was not added to the root manifest or lockfile.

To recreate the Windows screenshot tooling, run `npm install --prefix verification/browser-tools --no-save --package-lock=false --no-audit --no-fund playwright@1.65.2`. The capture script uses the installed Microsoft Edge executable.

## 4. Remaining hardcoded colors

The active `pages/`, `components/`, `data/` and `utils/` source scan found:
- No old blue/indigo/purple/violet/sky/cyan numeric color utilities.
- No literal hex or numeric RGB/RGBA colors.
- No Poppins or Inter font references.
- Palette definitions and the preserved success/error definitions remain centralized in `styles/globals.css`.

The following existing Tailwind status colors remain intentionally. Exact values come from the installed Tailwind 3 palette.

| Utility | Exact base color | Source locations |
| --- | --- | --- |
| `bg-green-100` | `#dcfce7` | `pages/verification.jsx:123`, `pages/verification.jsx:182`, `pages/verify/[enrollmentNumber].jsx:124`, `pages/verify/[enrollmentNumber].jsx:183` |
| `bg-green-500` | `#22c55e` | `components/Button.jsx:24` |
| `bg-green-600` | `#16a34a` | `components/Button.jsx:24` |
| `bg-red-100` | `#fee2e2` | `pages/about.tsx:126`, `pages/teachers/[id].jsx:58` |
| `bg-red-500` | `#ef4444` | `components/Button.jsx:23` |
| `bg-red-600` | `#dc2626` | `components/Button.jsx:23` |
| `text-green-500` | `#22c55e` | `pages/verification.jsx:240`, `pages/verify/[enrollmentNumber].jsx:241` |
| `text-green-600` | `#16a34a` | `pages/register.jsx:12` |
| `text-green-800` | `#166534` | `pages/verification.jsx:123`, `pages/verification.jsx:182`, `pages/verify/[enrollmentNumber].jsx:124`, `pages/verify/[enrollmentNumber].jsx:183` |
| `text-red-500` | `#ef4444` | `components/CourseGrid.jsx:48` |
| `text-red-600` | `#dc2626` | `pages/about.tsx:127`, `pages/teachers/[id].jsx:59`, `pages/verification.jsx:109`, `pages/verify/[enrollmentNumber].jsx:110` |

Neutral Tailwind white/black utilities and opacity modifiers remain for white cards/text, borders, and overlays:
`bg-black/20`, `bg-black/50`, `bg-white`, `bg-white/10`, `bg-white/20`, `bg-white/40`, `bg-white/60`, `bg-white/75`, `bg-white/80`, `bg-white/90`, `bg-white/95`, `border-white`, `border-white/10`, `border-white/15`, `border-white/20`, `border-white/40`, `border-white/60`, `border-white/70`, `border-white/80`, `text-white`, `text-white/75`, `text-white/80`, `text-white/85`, `text-white/90`, `to-white`, `to-white/10`, `via-white`.

These use the framework's white `#FFFFFF` and black `#000000`, with the stated alpha modifiers. Existing default neutral shadows also remain on small controls/portraits. Shared card shadows use the new navy token.

The standalone root [test-enrollment.html](test-enrollment.html) retains its original demo CSS; it is outside the active Next.js page routes. The favicon web manifest retains white theme/background colors. [ALNASR_AUDIT.md](ALNASR_AUDIT.md) is an unchanged historical audit containing original theme code/color references. Original image artwork and logos retain their embedded colors.

## 5. Final build and verification

**Final production build: PASS, exit 0.** [Full build output](verification/final-build.log).

All existing page routes compiled. The only build warning was the same outdated Browserslist data warning recorded at baseline.

**Content check: PASS.** `node verification/content-check.cjs` confirmed that existing JSX/static content phrases remain present, page/route filenames match baseline, and `data/courses.js` is byte-identical to baseline. Backend helpers and the local enrollment API handler were retained.

**Browser run: PASS.** All assertions passed, with 16 recorded checks/observations and 0 uncaught page exceptions. The final run captured all ten requested screenshots using Edge/Chromium at 1440px and 375px.

Checked in both viewport sizes:
- Home, Courses, About and Contact fit without horizontal document overflow.
- Lexend is the rendered font; footer background is the exact navy token.
- Shared card background, radius, border and visible shadow match the requested values.
- Section spacing where present matches 80px/56px.
- Primary button base/hover, pill radius and visible keyboard outline.
- Secondary button contrast, gold footer hover and reduced-motion badge behavior.
- Admission dialog bounds, Tab/Shift+Tab focus loop, Escape closing and focus restoration.

The earlier browser checks exposed the inactive-carousel overlay issue and a secondary-button hover override; both were corrected before the final passing run. The harness was also corrected to select visible mobile buttons and account for Tailwind's transparent ring-shadow layers.

Additional final read-only checks passed for the verification page and course/teacher error-page action buttons: white text on the exact primary color and a 9999px pill radius. Evidence: [remaining-routes.json](verification/remaining-routes.json).

### Read-only integration limits

No forms were submitted. Browser automation allows only GET, HEAD and read-only OPTIONS preflight requests. It aborted 5 attempted Google Maps RPC POST requests before transmission. Map rendering can be incomplete under that restriction. No application POST endpoint, email delivery or enrollment persistence was tested.

The admission modal's existing external course lookup did not populate in the local browser (desktop: 1 option(s), including the empty prompt; mobile: 1 option(s), including the empty prompt); its existing load-error message is visible in the screenshots. The server-rendered course listing loaded existing remote course data through GET. No course fixtures or fee replacements were injected.

Checksums for 117 ALQASIM source/config/document files remained unchanged. The current project has no `.git` directory. The temporary local preview server was stopped after capture.

## 6. Screenshots

The pages are full-page captures. Admission modal captures use the viewport with the dialog open. Desktop viewport: 1440 x 900. Mobile viewport: 375 x 812. Links show actual PNG dimensions.

| View | Desktop PNG | Mobile PNG |
| --- | --- | --- |
| Home | [1440 x 7855](verification/screenshots/home-desktop-1440.png) | [375 x 16849](verification/screenshots/home-mobile-375.png) |
| Courses | [1440 x 4484](verification/screenshots/courses-desktop-1440.png) | [375 x 11857](verification/screenshots/courses-mobile-375.png) |
| About | [1440 x 3184](verification/screenshots/about-desktop-1440.png) | [375 x 5701](verification/screenshots/about-mobile-375.png) |
| Contact | [1440 x 1824](verification/screenshots/contact-desktop-1440.png) | [375 x 3211](verification/screenshots/contact-mobile-375.png) |
| Admission modal (open) | [1440 x 900](verification/screenshots/admission-modal-desktop-1440.png) | [375 x 812](verification/screenshots/admission-modal-mobile-375.png) |

## 7. Cleanup limitation

Automatic approval review blocked deletion of `D:/alnasr-website` twice, including a separate command with the resolved absolute target checked. The only supplied reason was **"blocked by policy"**. That temporary folder remains. Its installed dependencies were moved into the active project before the blocked deletion; no copy-based development continued after the user's correction.
