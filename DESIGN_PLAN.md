# Al-Nasr design audit and implementation plan

## Reading the two sites

The Al Qasim homepage uses a broad Bootstrap split between its headline and a cutout portrait. The pastel ground, overlapping fact cards and counter strip give the first screen depth. Search, verification, course tags and application links compete for attention. Its portrait disappears below the desktop breakpoint. Lexend, short labels, blue links and predictable section spacing hold the longer page together.

The template's course cards use translating overlays, buttons have moving arrows, and the legacy scripts connect Lenis scrolling to GSAP's ticker and ScrollTrigger. The Next layout imports the template styles and a Bootstrap client module. The presence of the legacy scripts in public assets does not establish that they run on the Next homepage.

Al-Nasr already shares the blue, navy, amber and Lexend palette. Its text-only gradient banner repeats across all 13 routes. Six uniform cards make it difficult to distinguish published study options from announcements. The site's most valuable details are already structured well: fee frequencies, hostel totals, upcoming programs, contact links and a keyboard-operable navigation menu. All public routes use the same page component. The current admission and contact pages publish guidance, with WhatsApp and email as external handoffs.

## Asset decisions

| Reference or local source | Evidence and selection | Placement |
| --- | --- | --- |
| Al Qasim `all-img/home-image.png`, WebP cutouts, course and team photos | Template photography. No redistribution grant located for these images. Create a purpose-made microphone and books still life, with no implied student identity or endorsements. | Homepage editorial plate, with responsive WebP sources under `public/images/`. |
| `all-img/book.svg`, `star.svg`, `light.svg`, `target.svg` and the floating achievement stickers | Useful silhouettes and layering. Recreate the accent as an original graphic of a spoken waveform. | A small golden detail on the hero plate and a recurring motif in interior mastheads. |
| `banner/home-bg.jpg`, `topic.png`, `bg-scaled.jpg` | The soft fills work as staging areas. Replace the pastel raster texture with warm paper, ink rules and selective cobalt. | Page backgrounds, directory dividers and footer. |
| 51 SVG files in `images/icon/`, rating graphics, brand logos and bundled icon fonts | The local Lucide dependency covers functional icons. Other institutions' logos, awards and ratings have no place in Al-Nasr's content. | Program types, contact links and action arrows. |
| Accordion chevron embedded in `bootstrap/css/bootstrap.min.css` | Explicit Bootstrap 5.3.3 MIT header. Extract the vector with its license notice, adapting its color through a CSS mask. | Expandable navigation groups on every route. |
| Al-Nasr's existing open-book favicon | Existing public identity asset. Use it at a readable size alongside the academy wordmark. | Header and footer. |
| Ten WebP photos in the local client reference folder | Classroom and outdoor study photos include identifiable people. Publication rights are undocumented in the project. Keep the originals in the reference folder. | Future documentary content if cleared for publication. |

## Implementation sequence

1. Give the home hero a large typographic lead, primary program discovery action and direct fee and admission access. Keep its image visible on phones and reserve its dimensions before loading.
2. Turn the home highlights into shortcuts to real destinations. Group the program directory around published fees and updates. Keep all six options discoverable by default, preserve individual detail links and the kids fee anchor.
3. Give the interior pages a compact masthead, breadcrumb and clear reading column. Extend the same typography, rules, buttons and surfaces to fees, admission, contact, announcements and the footer.
4. Use native anchor scrolling, short focus and hover transitions and a one-time entrance. Honor reduced motion. Keep navigation logic, data, route paths and external destinations intact.
5. Build the production site and test all 13 routes at phone and desktop widths. Exercise filters, mobile and keyboard navigation, fee anchors and contact destinations. Inspect rendered screenshots and record the delivered image sizes.

## Delivered assets and verification

| Delivered asset | Use | File size |
| --- | --- | ---: |
| `public/images/spoken-english-480.webp` | 480 × 384 editorial still life | 20,660 bytes |
| `public/images/spoken-english-800.webp` | 800 × 640 responsive variant | 53,418 bytes |
| `public/images/spoken-english-1200.webp` | 1200 × 960 high-density variant | 121,440 bytes |
| `public/images/voice-wave.svg` | Original waveform shared by the gold seal and interior mastheads | 329 bytes |
| `public/images/disclosure.svg` | Bootstrap chevron with the MIT notice embedded | 1,325 bytes |

The production build, active-source lint and five content tests passed. A Chromium browser visited every public route at 320, 390, 820, 1280 and 1440 CSS pixels. Each page returned HTTP 200, contained one primary heading and fit the viewport. The checks exercised both directories, keyboard and mobile menus, the kids fee anchor, reduced motion and the WhatsApp and email destinations. No browser exceptions or HTTP errors occurred during those checks.

In a separate unthrottled localhost run, the homepage recorded zero layout shift through initial load. Largest contentful paint was 656 ms at 390 px with a 2× display and 368 ms at 1440 px with a 1× display. These measurements describe that browser run. Production network conditions and physical devices require field measurements.
