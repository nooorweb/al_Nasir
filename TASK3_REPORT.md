# Task 3 - Academy content

Date: 5 December 2026 (Asia/Karachi).

## Safety report recorded before code changes

- Repository: **public**, confirmed through the [GitHub repository API](https://api.github.com/repos/nooorweb/al_Nasir).
- Vercel connection: **unconfirmed**. The public GitHub deployments, commit-status and check-run endpoints returned no records. No local `.vercel/project.json` exists. `vercel.json` contains only generic Next.js configuration. These observations cannot establish whether a Vercel account has an integration configured.
- `Client details/`, `.env*` and `node_modules`: no tracked files found.
- `verification/`: **28 files were already committed**. The entire directory is now ignored for new files. Already-tracked files and the existing public history are preserved; an ignore rule does not untrack them or remove prior exposure.
- Work branch: **`alnasr-content`**, based on main commit `32683b0d8b10cf1953a113c2f534a949a5b02c85`. Main is unchanged. No push or deployment was performed, and Git history was not rewritten.
- Retired code and assets are preserved under `legacy/old-site/`, outside active routes, application imports and public assets. No original file contents were deleted.

## Content and routes

`data/site.js` is the source for academy identity, goal, page copy, metadata, program descriptions, navigation and contact values. `data/fees.js` is the source for fees, durations, fee labels and announcements. Pages use these sources through shared rendering components.

Name: **Al-Nasr English Language Academy, Chakdara**.

Goal: **Learn English, Build Confidence, and Speak Without Fear.**

The client subsequently supplied WhatsApp **03238005530** (stored in international form as **+92 323 8005530**) and email **alnasar609@gmail.com**. Both are displayed on Contact and in the shared footer. Phone calling, map, socials and street address remain empty; unavailable links are hidden. No contact values, staff, testimonials, statistics or photographs were invented.

All 13 requested routes have a page title, meta description, banner and short factual text:

| Route | Content |
| --- | --- |
| `/` | Academy identity, goal and study options |
| `/about` | Academy goal |
| `/our-academy` | Local session options and fees |
| `/hostel` | Hostel admission, monthly breakdown and total |
| `/courses` | Program links and kids phases |
| `/fees` | All four published fee groups |
| `/online-classes` | Online packages; schedules/access details unavailable |
| `/female-classes` | Class details not yet published |
| `/ielts` | Launch announcement; no fee |
| `/success-stories` | Coming soon |
| `/gallery` | Coming soon |
| `/contact` | Client-provided WhatsApp and email; no form |
| `/admission` | Application form unavailable; study/fee links only |

Contact and admission pages contain no forms, submission handlers or success messages. Apply Now navigates to `/admission`; it does not open or submit the former enrollment form.

## Published fees verified

| Study option | Charges |
| --- | --- |
| Hostel | Admission Rs. 15,000 one-time; monthly rent Rs. 3,000, food Rs. 15,000 and classes Rs. 5,000; **monthly total Rs. 23,000**, excluding admission |
| Local | Admission Rs. 15,000 one-time; one morning or afternoon session Rs. 2,000/month; full day Rs. 3,000/month |
| Online | 2 months Rs. 10,000; 3 months Rs. 15,000; 6 months Rs. 25,000; no admission fee stated |
| Kids | One year in four phases of three months; Phase 1 Rs. 10,000; Phases 2-4 **To be announced**; no admission fee stated |
| IELTS | **Launching soon. Start date to be announced.** No fee |

Unknown phase fees use `null` and render their announcement, never zero. The formatter rejects nonnumeric fees. Hostel monthly total is calculated from the three monthly charges only.

## Navigation and theme

- Sticky header with the requested Home, About dropdown, Programs dropdown, Hostel, Fees, Contact and Apply Now destinations, in order.
- Dropdowns support click/touch, Enter, Space, Arrow Up/Down, Tab and Escape. Escape restores focus; navigation closes after a mobile selection. Outside pointer interaction and focus leaving a dropdown close it.
- Footer reads academy identity, goal and page links from the content source; contact information renders only when available.
- Task 2 tokens, global CSS, Tailwind 3 configuration and the Lexend font setup are unchanged: `styles/globals.css`, `tailwind.config.js` and `pages/_app.js` match main exactly. Existing focus and reduced-motion styles remain in use.
- Old image branding was replaced with text identity and a small theme-colored SVG favicon. Removed the external icon stylesheet from `_document.js`.

## Retired implementation preserved without serving it

**100 former files were moved intact** into `legacy/old-site/`: old pages, API handler, components, data, utilities, public images/assets and supporting documents/scripts. No original file contents were deleted. `legacy/old-site/preserved-files.json` records original paths, archive paths and SHA-256 hashes; all 100 hashes were verified.

The archive is outside Pages Router routes, public assets and active imports. It is excluded from TypeScript checking and ESLint; existing Tailwind content paths do not scan it. Do not execute archived service tests.

The active application contains no old portal/API imports or requests. The local enrollment API, former verification routes, CEO, teacher, MoU and registration pages are no longer routes. Old imagery is no longer public. Historical audit reports and already tracked verification records remain unchanged.

## Files changed

- Content: `data/site.js`, `data/fees.js`.
- Shared rendering: `components/SitePage.jsx`, `PageBanner.jsx`, `FeeStructure.jsx`, `ContactDetails.jsx`.
- Navigation/shell: `components/Navbar.jsx`, `Footer.jsx`, `Layout.jsx`, `pages/_document.js`.
- Pages: the 13 route wrappers listed above; the former TypeScript about page is archived and replaced by `pages/about.jsx`.
- Assets: `public/favicon.svg`; former public assets moved to the archive.
- Safety/tooling/docs: `.gitignore`, `eslint.config.mjs`, `tsconfig.json`, the `package.json` test script, `tests/content.test.mjs`, `README.md`, this report and `legacy/old-site/`.
- No dependency versions or lockfile changes. No changes to ALQASIM or a sibling project copy.

## Verification results

| Check | Result |
| --- | --- |
| `npm test` | **PASS: 5 tests**, covering fee values/totals, unknown amounts, route destinations and empty contacts |
| `npm run build` | **PASS: exit 0**, Next.js 15.5.7; all 13 requested routes statically rendered |
| Build warning | Existing Browserslist/caniuse-lite data is 12 months old; no dependency update performed |
| Browser coverage | **PASS: all 13 routes at both 375px and 1440px**, 26 route/viewport checks |
| Page checks | HTTP 200, correct title/meta, one H1, Lexend, no horizontal overflow, no retired branding, no forms/maps/empty contact links |
| Fee/status checks | Published values, hostel total, online/kids admission-fee omission, three unknown kids fees, IELTS announcement and Coming soon pages passed |
| Navigation | Desktop keyboard and mobile touch checks passed, including Escape/focus restoration and link navigation |
| Retired paths | **12 return HTTP 404**, listed below |
| Browser network | **0 external requests, 0 write requests, 0 page exceptions**; browser checks blocked any non-GET/HEAD request |
| Archive integrity | **100/100 hashes match** |
| Git safety | Main unchanged; existing tracked verification files unchanged; all four sensitive/local locations ignored |

Retired paths checked with local GET requests: `/ceo`, `/teachers`, `/mou-details`, `/register`, `/verification`, `/verify/retired`, `/courses/123`, `/api/enroll`, `/logo.jpeg`, `/favicon.png`, `/images/register.jpeg`, `/legacy/old-site/public/logo.jpeg`.

Local verification records: `verification/task3-build.log`, `task3-build.exit`, `task3-browser.log`, `task3-results.json`, `task3-check.cjs` and `task3-source-search.json`. These new files are ignored and are not included in the commit. The production preview used only `127.0.0.1:3120`; no forms were submitted and no deployment was performed.

## Screenshots

28 local screenshots were captured: every requested route at both widths, plus open navigation at each width. They are under `verification/task3-screenshots/` and ignored by Git.

| Page | Mobile, 375px | Desktop, 1440px |
| --- | --- | --- |
| Home | [375px](verification/task3-screenshots/home-375.png) | [1440px](verification/task3-screenshots/home-1440.png) |
| Courses | [375px](verification/task3-screenshots/courses-375.png) | [1440px](verification/task3-screenshots/courses-1440.png) |
| About | [375px](verification/task3-screenshots/about-375.png) | [1440px](verification/task3-screenshots/about-1440.png) |
| Fees | [375px](verification/task3-screenshots/fees-375.png) | [1440px](verification/task3-screenshots/fees-1440.png) |
| Contact | [375px](verification/task3-screenshots/contact-375.png) | [1440px](verification/task3-screenshots/contact-1440.png) |
| Admission | [375px](verification/task3-screenshots/admission-375.png) | [1440px](verification/task3-screenshots/admission-1440.png) |
| Navigation open | [375px](verification/task3-screenshots/navigation-375.png) | [1440px](verification/task3-screenshots/navigation-1440.png) |

## Remaining source matches

Case-insensitive search for **Global**, **Bannu**, **USECS** and **Cisco** covered active source/configuration, root documentation, the archive, dependency lockfile and previously tracked verification text. Installed dependencies, build output, Git internals, environment files, private reference material and new verification artifacts were excluded. This report is excluded because it records the search terms themselves.

**No old-brand matches remain in the active application.** The two active/configuration substring matches are generic names: `pages/_app.js:1` imports `styles/globals.css`, and generated `next-env.d.ts:2` references `next/image-types/global`. Lockfile matches are generic dependency names/paths containing `global`, not academy branding.

Old-brand matches remain in the inactive archive and historical reports/verification records deliberately retained under the no-deletion instruction. The table below records all files with matches. Counts are case-insensitive occurrences, including generic substring matches.

| File | Global | Bannu | USECS | Cisco | Matching lines |
| --- | ---: | ---: | ---: | ---: | ---: |
| `ALNASR_AUDIT.md` | 118 | 10 | 2 | 3 | 117 |
| `TASK2_REPORT.md` | 7 | 0 | 0 | 0 | 5 |
| `next-env.d.ts` | 1 | 0 | 0 | 0 | 1 |
| `package-lock.json` | 9 | 0 | 0 | 0 | 7 |
| `legacy/old-site/components/CounterSection.jsx` | 1 | 1 | 0 | 0 | 1 |
| `legacy/old-site/components/EnrollmentForm.jsx` | 1 | 0 | 0 | 0 | 1 |
| `legacy/old-site/components/Footer.jsx` | 5 | 5 | 0 | 0 | 6 |
| `legacy/old-site/components/Hero.jsx` | 2 | 2 | 0 | 0 | 2 |
| `legacy/old-site/components/Layout.jsx` | 1 | 2 | 0 | 0 | 2 |
| `legacy/old-site/components/MOUSection.jsx` | 2 | 1 | 1 | 3 | 3 |
| `legacy/old-site/components/Navbar.jsx` | 1 | 1 | 0 | 0 | 1 |
| `legacy/old-site/data/aboutCarousel.js` | 1 | 1 | 0 | 0 | 1 |
| `legacy/old-site/data/courses.js` | 3 | 0 | 0 | 0 | 3 |
| `legacy/old-site/data/foundation.js` | 1 | 0 | 0 | 0 | 1 |
| `legacy/old-site/data/testimonials.js` | 2 | 2 | 0 | 0 | 2 |
| `legacy/old-site/pages/about.tsx` | 5 | 3 | 0 | 0 | 4 |
| `legacy/old-site/pages/ceo.jsx` | 4 | 6 | 0 | 0 | 5 |
| `legacy/old-site/pages/contact.jsx` | 1 | 2 | 0 | 0 | 2 |
| `legacy/old-site/pages/courses/[id].jsx` | 4 | 2 | 0 | 0 | 4 |
| `legacy/old-site/pages/courses/index.jsx` | 1 | 1 | 0 | 0 | 1 |
| `legacy/old-site/pages/index.jsx` | 4 | 3 | 0 | 0 | 4 |
| `legacy/old-site/pages/mou-details.jsx` | 5 | 1 | 2 | 4 | 6 |
| `legacy/old-site/pages/register.jsx` | 2 | 2 | 0 | 0 | 2 |
| `legacy/old-site/pages/teachers/[id].jsx` | 2 | 2 | 0 | 0 | 2 |
| `legacy/old-site/pages/teachers/index.jsx` | 1 | 1 | 0 | 0 | 1 |
| `legacy/old-site/pages/verification.jsx` | 1 | 1 | 0 | 0 | 1 |
| `legacy/old-site/pages/verify/[enrollmentNumber].jsx` | 1 | 1 | 0 | 0 | 1 |
| `legacy/old-site/support/API_SETUP.md` | 1 | 0 | 0 | 0 | 1 |
| `legacy/old-site/utils/api.js` | 1 | 0 | 0 | 0 | 1 |
| `pages/_app.js` | 1 | 0 | 0 | 0 | 1 |
| `verification/content-baseline.json` | 34 | 27 | 3 | 6 | 39 |

Exact line numbers and per-term results are recorded locally in `verification/task3-source-search.json`. Retaining these historical matches does not make them application routes or public assets.

## Remaining unavailable information

Vercel integration cannot be confirmed from inspected public/local evidence. Phone calling, map, socials, street address, female-class arrangements, online schedules/access details, kids Phases 2-4 fees, IELTS start date, gallery and success stories remain unavailable. No details were invented to fill these gaps. Contact and admission submissions remain intentionally unimplemented.

## Client contact update - 5 December 2026

- Added the client-provided official WhatsApp number `03238005530`, formatted as `+92 323 8005530`, and email `alnasar609@gmail.com` to `data/site.js`.
- Existing shared contact rendering now displays these details on Contact and in the footer. WhatsApp links to `https://wa.me/923238005530`; email links to `mailto:alnasar609@gmail.com`.
- Updated Contact copy and metadata to reflect the available details. The supplied WhatsApp number was not assumed to be a phone-call contact.
- Updated the existing content test to check supplied contacts and retain assertions that unavailable contacts remain empty. `npm test`: **5 passed**. `npm run build`: **passed, exit 0**, with the same Browserslist warning.
- Focused browser checks passed at **375px and 1440px**: both contact links visible in Contact and footer, correct destinations, no horizontal overflow, no forms and no external/write requests. WhatsApp and email links were inspected without opening them or sending messages.
- Updated screenshots: [375px](verification/client-contact-375.png), [1440px](verification/client-contact-1440.png). Local evidence: `verification/client-contact-results.json`, `client-contact-build.log`, `client-contact-check.cjs`. These files are ignored. Earlier full-site checks/screenshots above record the initial content phase before this update.
- No push or deployment performed; work remains on `alnasr-content`.
