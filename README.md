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

Edit academy copy, navigation and contact details in `data/site.js`. Edit published charges and announcements in `data/fees.js`. Contact links are hidden when their values are empty. The admission form prepares a WhatsApp enquiry for the visitor to review and send; it does not store applications or confirm admission. Optimized academy photos are in `public/images/`; full-resolution client originals remain in the ignored local `Client details/` folder.

All published fee categories are included on `/courses#fees`. Fee buttons link to that section; the retired `/fees` URL permanently redirects there.

All ten distinct supplied photos appear in the gallery. The HEIC and WebP versions of IMG_6492 show the same photo. The homepage uses a 3:2 landscape crop for its main image; subjects remain visible in the smaller 4:3 frames.

The gallery has a swipeable photo slider with previous/next buttons, thumbnails and arrow-key navigation. Clicking the main photo opens a full-size preview; Escape closes it. Slides advance on user input and respect reduced-motion preferences.

| Client original | Published crop | Additional placement |
| --- | --- | --- |
| IMG_6119.webp | academy-leadership.webp | About (identities and roles are unconfirmed) |
| IMG_6310.webp | instructor-mentoring.webp | Our Academy |
| IMG_6323.webp | classroom-lesson-landscape.webp | Homepage classroom chapter |
| IMG_6328.webp | whiteboard-session.webp | Homepage speaking chapter |
| IMG_6330.webp | hero-speaking-landscape.webp | Homepage hero |
| IMG_6492.webp | online-lesson-recording.webp | Online Classes |
| IMG_6713.webp | reading-coaching.webp | Gallery |
| IMG_7589.webp | kids-speaking-landscape.webp | Homepage kids course link and chapter |
| IMG_7591.webp | courtyard-landscape.webp | Homepage courtyard chapter |
| IMG_7592.webp | campus-immersion-landscape.webp | Homepage academy and vision |

The Rs. 2,000 morning or afternoon option is a confirmed monthly fee for one daily session. The existing +92 323 8005530 number is for WhatsApp only; the academy will provide a separate phone number. The exact address/Google Maps pin, social profiles, hostel media and student testimonials are still pending. IELTS retains the supplied December announcement without inventing a start date or year.

The footer embeds the client-supplied Google Maps overview of Chakdara with an external map link. Edit the embed URL in `site.contact.mapEmbed`. It shows the area while the academy's exact pin is pending.

## Retired files

`legacy/old-site/` preserves the former implementation without serving or importing it. Do not run archived scripts. Unused legacy images and obsolete verification screenshots have been removed; earlier versions remain in Git history. Historical reports and remaining tracked verification records are retained. New verification artifacts, local screenshot review packs, reference material, environment files and installed dependencies are ignored.
