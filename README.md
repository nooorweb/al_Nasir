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

Edit academy copy, navigation and contact details in `data/site.js`. Edit published charges and announcements in `data/fees.js`. Contact links are hidden when their values are empty. The admission form prepares a WhatsApp enquiry for the visitor to review and send; it does not store applications or confirm admission. Original academy photos are in `public/images/`.

The academy still needs to confirm the exact address/Google Maps pin, phone contact, social profiles, hostel media and student testimonials. The Rs. 2,000 daily-session option is shown without an assumed billing period until the academy confirms it. IELTS retains the supplied December announcement without inventing a start date or year.

## Retired files

`legacy/old-site/` preserves the former implementation without serving or importing it. Do not run archived scripts. Unused legacy images and obsolete verification screenshots have been removed; earlier versions remain in Git history. Historical reports and remaining tracked verification records are retained. New verification artifacts, local screenshot review packs, reference material, environment files and installed dependencies are ignored.
