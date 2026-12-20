import { site } from "../data/site";

// Brand marks from Simple Icons (CC0-1.0). Facebook and YouTube are compound
// paths: the letter or play triangle is a cutout, so they sit on white.
const TIKTOK_NOTE =
  "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z";

export function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path
        fill="#0866FF"
        d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
      />
    </svg>
  );
}

export function YouTubeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path
        fill="#FF0000"
        d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
      />
    </svg>
  );
}

export function TikTokIcon(props) {
  return (
    <svg viewBox="-1.2 -1 26.4 26" aria-hidden="true" focusable="false" {...props}>
      <path fill="#25F4EE" d={TIKTOK_NOTE} transform="translate(-0.7 0.55)" />
      <path fill="#FE2C55" d={TIKTOK_NOTE} transform="translate(0.7 -0.55)" />
      <path fill="#111111" d={TIKTOK_NOTE} />
    </svg>
  );
}

const icons = {
  facebook: FacebookIcon,
  youtube: YouTubeIcon,
  tiktok: TikTokIcon,
};

export function socialIcon(id) {
  return icons[id] || null;
}

export default function SocialLinks({ className = "" }) {
  const links = site.contact.socials.filter((item) => item.href);
  if (!links.length) return null;

  return (
    <ul className={`flex flex-wrap gap-x-2 gap-y-4 ${className}`}>
      {links.map((item) => {
        const Icon = socialIcon(item.id);
        const name = item.handle ? `${item.label} ${item.handle}` : item.label;
        return (
          <li key={item.href}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} (opens in a new tab)`}
              title={name}
              className="group flex w-[5.5rem] flex-col items-center gap-1.5 rounded-xl text-center"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-[0_8px_18px_-10px_rgba(0,0,0,0.7)] transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
                {Icon && <Icon className="h-7 w-7" />}
              </span>
              <span className="flex min-h-9 flex-col justify-start">
                <span className="text-xs font-semibold leading-tight text-white">{item.label}</span>
                {item.handle && (
                  <span className="text-[11px] leading-tight text-white/75">{item.handle}</span>
                )}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
