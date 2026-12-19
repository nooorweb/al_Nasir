# Al-Nasr English Language Academy

The public website for Al-Nasr English Language Academy, Chakdara. Built with Next.js Pages Router, Tailwind CSS 3 and Lexend.

## Local development

```sh
npm ci --no-audit --no-fund
npm run dev
```

## Checks

```sh
npm test
npm run build
```

## Content

Edit academy copy, navigation and contact details in `data/site.js`. Courses, prices, schedules, images and active status are managed in the Al-Nasr Laravel admin at http://localhost:8000/admin/. The website reads the shared database through that API; no static price fallback is used. Admission applications are saved as pending enrollments for academy review. Contact links are hidden when their values are empty. Optimized academy photos are in `public/images/`; full-resolution client originals remain in the ignored local `Client details/` folder.

For local development, set the server-only `ALNASR_API_URL=http://127.0.0.1:8000/api` in `.env.local` and start Laravel before using the catalog or submitting applications. Production defaults to `https://api.alnasrenglishacademy.com/api`; a custom `ALNASR_API_URL` overrides that address. Never set a localhost API URL in Vercel. Admin changes appear on the next website load. The public site remains a Next.js application; the React admin and Laravel source are in `D:\alNasir mangment`, with setup instructions there.

Certificate QR codes open `/verify/{certificateNumber}` on this site. The server-rendered verification page queries the public Laravel endpoint and shows the verified certificate details without caching them. Deploy the Laravel verification endpoint before relying on the website route.

The Home page shows course cards in a continuous right-to-left carousel. Hover or keyboard focus pauses it, and the Pause scrolling button also works on touch screens. Reduced-motion users receive a manually scrollable row. View All Courses opens `/courses`, which uses a static three-column desktop grid (two on tablets and one on phones). Cards share the same branded banner, current price, schedule or hostel total, admission charge and course details link; uploaded course images appear beneath the dark banner overlay.

With the website running and Playwright available, run `node tests/course-carousel.cjs` for the browser regression check. `WEBSITE_URL`, `PLAYWRIGHT_MODULE` and `BROWSER_PATH` can override the local address, module location and browser executable. It checks animation, looping, pause controls, keyboard navigation, responsive grids, reduced motion and small catalogs without changing academy records.

All published fee categories are included on `/courses#fees`. Fee buttons link to that section; the retired `/fees` URL permanently redirects there.

The gallery includes the original ten photos plus ten later classroom, courtyard, and online-studio photographs. Repeated shots of the same lesson, phone screenshots of video calls, a camera-app capture, a personal sunset portrait, and a second cake photo were left out so the pages do not show phone controls, participant names, or near-duplicate frames. The homepage uses a 3:2 landscape crop for its main image; subjects remain visible in the smaller 4:3 frames.

The gallery shows one large 4:3 photograph beside its caption, with a thumbnail grid underneath. Previous and next buttons, swipe, and arrow keys move between photos. Clicking the main photo opens a large preview; Escape closes it. Slides advance on user input and respect reduced-motion preferences.

| Client original | Published crop | Additional placement |
| --- | --- | --- |
| IMG_6119.webp | academy-leadership.webp | About (identities and roles are unconfirmed) |
| IMG_6310.webp | instructor-mentoring.webp | Gallery |
| IMG_6323.webp | classroom-lesson-landscape.webp | Gallery |
| IMG_6328.webp | whiteboard-session.webp | Homepage speaking chapter |
| IMG_6330.webp | hero-speaking-landscape.webp | Gallery |
| IMG_6492.webp | online-lesson-recording.webp | Gallery |
| IMG_8394 | fluency-lesson-landscape.webp | Homepage hero and gallery |
| IMG-20261124-WA0201 | class-podium-speaking.webp | Homepage classroom chapter and gallery |
| IMG_7584.HEIC | outdoor-class-landscape.webp | Homepage academy and vision, gallery |
| IMG_7590.HEIC | youth-speaking-circle.webp | Homepage youth chapter and gallery |
| IMG_8335.HEIC | full-class-lesson.webp | Gallery |
| IMG_8352.HEIC | side-lesson.webp | Gallery |
| IMG_8383.HEIC | grammar-practice.webp | Our Academy and gallery |
| IMG-20261122-WA0293 | online-studio-lesson.webp | Online Classes and gallery |
| IMG_8267.HEIC | online-live-class.webp | Gallery |
| IMG_7979.HEIC | admissions-milestone.webp | Gallery |
| IMG_6713.webp | reading-coaching.webp | Gallery |
| IMG_7589.webp | kids-speaking-landscape.webp | Homepage kids course link |
| IMG_7591.webp | courtyard-landscape.webp | Homepage courtyard chapter |
| IMG_7592.webp | campus-immersion-landscape.webp | Gallery |

Current course charges come from the shared database. The existing +92 323 8005530 number is for WhatsApp only; the academy will provide a separate phone number. The exact address/Google Maps pin, social profiles, hostel media and student testimonials are still pending. The IELTS record includes the supplied 45-day course, Rs. 25,000 package fee and 1 January 2027 start date. Content Creation is seeded as a one-month Rs. 10,000 package. Both new courses support online and physical attendance without an additional admission charge.

The footer embeds the client-supplied Google Maps overview of Chakdara with an external map link. Edit the embed URL in `site.contact.mapEmbed`. It shows the area while the academy's exact pin is pending.

## Retired files

`legacy/old-site/` preserves the former implementation without serving or importing it. Do not run archived scripts. Unused legacy images and obsolete verification screenshots have been removed; earlier versions remain in Git history. Historical reports and remaining tracked verification records are retained. New verification artifacts, local screenshot review packs, reference material, environment files and installed dependencies are ignored.
