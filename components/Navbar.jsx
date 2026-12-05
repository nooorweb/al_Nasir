import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import Button from "./Button";
import { site } from "../data/site";

export default function Navbar() {
  const { asPath } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState(null);
  const header = useRef(null);
  const mobileToggle = useRef(null);
  const toggles = useRef({});
  const lists = useRef({});

  const closeNavigation = () => {
    setMobileOpen(false);
    setOpenGroup(null);
  };

  useEffect(() => {
    setMobileOpen(false);
    setOpenGroup(null);
  }, [asPath]);

  useEffect(() => {
    const outside = (event) => {
      if (!header.current?.contains(event.target)) {
        setOpenGroup(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  const activePath = asPath.split(/[?#]/)[0];
  const linkClass = (href) => `flex min-h-[44px] items-center rounded-md px-3 py-2.5 text-sm font-medium transition-colors hover:bg-surface hover:text-primary ${activePath === href ? "text-primary xl:border-b-2 xl:border-primary xl:pb-1" : "text-navy"}`;

  const groupKey = (event, id) => {
    if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    setOpenGroup(id);
    requestAnimationFrame(() => {
      const links = Array.from(lists.current[id]?.querySelectorAll("a") || []);
      const current = links.indexOf(document.activeElement);
      const next = event.key === "ArrowDown"
        ? (current + 1) % links.length
        : (current < 0 ? links.length - 1 : (current - 1 + links.length) % links.length);
      links[next]?.focus();
    });
  };

  const escape = (event) => {
    if (event.key !== "Escape") return;
    if (openGroup) {
      event.preventDefault();
      toggles.current[openGroup]?.focus();
      setOpenGroup(null);
    } else if (mobileOpen) {
      event.preventDefault();
      setMobileOpen(false);
      mobileToggle.current?.focus();
    }
  };

  return (
    <header ref={header} onKeyDown={escape} className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur">
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" onClick={closeNavigation} className="flex min-w-0 items-center gap-3 text-navy" aria-label={site.name}>
          <span aria-hidden="true" className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-md bg-navy text-base font-bold text-accent">{site.initials}</span>
          <span className="min-w-0">
            <span className="block text-lg font-bold leading-tight">{site.shortName}</span>
            <span className="block text-xs leading-relaxed text-body">{site.descriptor}</span>
            <span className="block text-xs text-body">{site.location}</span>
          </span>
        </Link>

        <button ref={mobileToggle} type="button" className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-border text-navy xl:hidden"
          aria-label={mobileOpen ? site.ui.closeMenu : site.ui.openMenu} aria-expanded={mobileOpen} aria-controls="academy-navigation"
          onClick={() => { setMobileOpen(!mobileOpen); setOpenGroup(null); }}>
          {mobileOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>

        <nav id="academy-navigation" aria-label={site.ui.navigation}
          className={`${mobileOpen ? "block" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-7rem)] overflow-y-auto border-b border-border bg-white px-4 py-4 shadow-card xl:static xl:flex xl:max-h-none xl:items-center xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0 xl:shadow-none`}>
          <ul className="flex flex-col divide-y divide-card-border xl:flex-row xl:items-center xl:gap-1 xl:divide-y-0">
            {site.navigation.map((item) => item.children ? (
              <li key={item.id} className="relative"
                onKeyDown={(event) => groupKey(event, item.id)}
                onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpenGroup((current) => current === item.id ? null : current); }}>
                <button ref={(element) => { toggles.current[item.id] = element; }} type="button"
                  aria-expanded={openGroup === item.id} aria-controls={`navigation-${item.id}`}
                  className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-full px-3 py-2.5 text-sm font-medium hover:bg-surface hover:text-primary ${item.children.some((child) => child.href === activePath) ? "text-primary xl:border-b-2 xl:border-primary xl:pb-1" : "text-navy"}`}
                  onClick={() => setOpenGroup(openGroup === item.id ? null : item.id)}>
                  {item.label}
                  <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform motion-reduce:transition-none ${openGroup === item.id ? "rotate-180" : ""}`} />
                </button>
                {openGroup === item.id && (
                  <ul ref={(element) => { lists.current[item.id] = element; }} id={`navigation-${item.id}`} className="ml-3 divide-y divide-card-border border-l border-border pl-2 xl:absolute xl:left-0 xl:top-full xl:m-0 xl:min-w-[220px] xl:divide-y-0 xl:rounded-card xl:border xl:border-card-border xl:bg-white xl:p-2 xl:shadow-card">
                    {item.children.filter((child) => child.href).map((child) => (
                      <li key={child.href}><Link href={child.href} className={linkClass(child.href)} onClick={closeNavigation} aria-current={activePath === child.href ? "page" : undefined}>{child.label}</Link></li>
                    ))}
                  </ul>
                )}
              </li>
            ) : item.href ? (
              <li key={item.href}><Link href={item.href} className={linkClass(item.href)} onClick={closeNavigation} aria-current={activePath === item.href ? "page" : undefined}>{item.label}</Link></li>
            ) : null)}
          </ul>
          <div className="mt-4 space-y-3 border-t border-card-border pt-4 xl:ml-3 xl:mt-0 xl:space-y-0 xl:border-0 xl:pt-0">
            {site.ui.applyHref && <Button href={site.ui.applyHref} className="min-h-[44px] w-full xl:w-auto" onClick={closeNavigation}>{site.ui.apply}</Button>}
            {site.contact.whatsapp && <a href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`} className="btn-secondary min-h-[44px] w-full text-sm xl:hidden" onClick={closeNavigation}><MessageCircle aria-hidden="true" className="h-4 w-4 flex-shrink-0" />{site.ui.whatsapp}: {site.contact.whatsapp}</a>}
          </div>
        </nav>
      </div>
    </header>
  );
}
