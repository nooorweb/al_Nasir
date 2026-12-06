import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import BrandMark from "./BrandMark";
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

  const desktopLinkClass = (href) =>
    `nav-link-underline flex min-h-[44px] items-center px-3 py-2 text-sm font-medium transition-colors duration-150 ${
      activePath === href ? "text-primary font-semibold" : "text-navy hover:text-primary"
    }`;

  const dropdownLinkClass = (href) =>
    `flex min-h-[44px] items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 ${
      activePath === href
        ? "bg-primary/10 text-primary font-semibold"
        : "text-navy hover:bg-surface hover:text-primary"
    }`;

  const groupKey = (event, id) => {
    if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    setOpenGroup(id);
    requestAnimationFrame(() => {
      const links = Array.from(lists.current[id]?.querySelectorAll("a") || []);
      const current = links.indexOf(document.activeElement);
      const next =
        event.key === "ArrowDown"
          ? (current + 1) % links.length
          : current < 0
            ? links.length - 1
            : (current - 1 + links.length) % links.length;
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
    <header
      ref={header}
      onKeyDown={escape}
      className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur-md"
    >
      <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={closeNavigation}
          className="group flex min-w-0 items-center gap-3 rounded-lg text-navy"
          aria-label={site.name}
        >
          <BrandMark className="h-11 w-11 flex-shrink-0 transition-transform duration-200 group-hover:scale-[1.03]" />
          <span className="min-w-0">
            <span className="block font-heading text-lg font-bold leading-tight tracking-tight text-navy">
              {site.shortName}
            </span>
            <span className="block truncate text-xs font-medium text-mutedText">
              {site.descriptor} · {site.location}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2.5 xl:hidden">
          {site.ui.applyHref && (
            <Button
              href={site.ui.applyHref}
              size="sm"
              className="hidden min-h-[44px] px-4 text-xs sm:inline-flex"
              onClick={closeNavigation}
            >
              {site.ui.apply}
            </Button>
          )}
          <button
            ref={mobileToggle}
            type="button"
            className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-navy/20 bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
            aria-label={mobileOpen ? site.ui.closeMenu : site.ui.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="academy-navigation"
            onClick={() => {
              setMobileOpen(!mobileOpen);
              setOpenGroup(null);
            }}
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Desktop navigation */}
        <nav aria-label={site.ui.navigation} className="hidden xl:flex xl:items-center xl:gap-2">
          <ul className="flex items-center gap-1">
            {site.navigation.map((item) =>
              item.children ? (
                <li
                  key={item.id}
                  className="relative"
                  onKeyDown={(event) => groupKey(event, item.id)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setOpenGroup((current) => (current === item.id ? null : current));
                    }
                  }}
                >
                  <button
                    ref={(element) => {
                      toggles.current[item.id] = element;
                    }}
                    type="button"
                    aria-expanded={openGroup === item.id}
                    aria-controls={`navigation-${item.id}`}
                    data-active={item.children.some((child) => child.href === activePath)}
                    className={`nav-link-underline flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                      item.children.some((child) => child.href === activePath)
                        ? "font-semibold text-primary"
                        : "text-navy hover:text-primary"
                    }`}
                    onClick={() => setOpenGroup(openGroup === item.id ? null : item.id)}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 transition-transform duration-200 motion-reduce:transition-none ${
                        openGroup === item.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {openGroup === item.id && (
                      <motion.ul
                        ref={(element) => {
                          lists.current[item.id] = element;
                        }}
                        id={`navigation-${item.id}`}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 top-full mt-2 min-w-[232px] rounded-xl border border-card-border bg-white p-2 shadow-floating"
                      >
                        {item.children
                          .filter((child) => child.href)
                          .map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className={dropdownLinkClass(child.href)}
                                onClick={closeNavigation}
                                aria-current={activePath === child.href ? "page" : undefined}
                              >
                                <span>{child.label}</span>
                                <ArrowRight
                                  aria-hidden="true"
                                  className="h-3.5 w-3.5 opacity-45"
                                />
                              </Link>
                            </li>
                          ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </li>
              ) : item.href ? (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    data-active={activePath === item.href}
                    className={desktopLinkClass(item.href)}
                    onClick={closeNavigation}
                    aria-current={activePath === item.href ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ) : null
            )}
          </ul>

          {site.ui.applyHref && (
            <div className="ml-3 border-l border-border pl-4">
              <Button
                href={site.ui.applyHref}
                className="min-h-[44px] px-5 py-2.5 text-sm"
                onClick={closeNavigation}
              >
                {site.ui.apply}
              </Button>
            </div>
          )}
        </nav>

        {/* Mobile / Tablet Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="academy-navigation"
              aria-label={site.ui.navigation}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-border bg-surface px-4 py-5 shadow-floating xl:hidden"
            >
              <ul className="flex flex-col divide-y divide-card-border">
                {site.navigation.map((item) =>
                  item.children ? (
                    <li
                      key={item.id}
                      className="py-1"
                      onKeyDown={(event) => groupKey(event, item.id)}
                    >
                      <button
                        ref={(element) => {
                          toggles.current[item.id] = element;
                        }}
                        type="button"
                        aria-expanded={openGroup === item.id}
                        aria-controls={`mobile-navigation-${item.id}`}
                        className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-base font-semibold ${
                          item.children.some((child) => child.href === activePath)
                            ? "text-primary"
                            : "text-navy"
                        }`}
                        onClick={() => setOpenGroup(openGroup === item.id ? null : item.id)}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-4 w-4 transition-transform duration-200 ${
                            openGroup === item.id ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {openGroup === item.id && (
                        <ul
                          ref={(element) => {
                            lists.current[item.id] = element;
                          }}
                          id={`mobile-navigation-${item.id}`}
                          className="mb-2 ml-3 space-y-1 border-l border-border pl-3"
                        >
                          {item.children
                            .filter((child) => child.href)
                            .map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  className={dropdownLinkClass(child.href)}
                                  onClick={closeNavigation}
                                  aria-current={activePath === child.href ? "page" : undefined}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                        </ul>
                      )}
                    </li>
                  ) : item.href ? (
                    <li key={item.href} className="py-1">
                      <Link
                        href={item.href}
                        className={`flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-semibold ${
                          activePath === item.href ? "bg-primary/10 text-primary" : "text-navy"
                        }`}
                        onClick={closeNavigation}
                        aria-current={activePath === item.href ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ) : null
                )}
              </ul>
              <div className="mt-5 grid gap-3 border-t border-border pt-5 sm:grid-cols-2">
                {site.ui.applyHref && (
                  <Button
                    href={site.ui.applyHref}
                    className="min-h-[48px] w-full"
                    onClick={closeNavigation}
                  >
                    {site.ui.apply}
                  </Button>
                )}
                {site.contact.whatsapp && (
                  <a
                    href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`}
                    className="btn-secondary min-h-[48px] w-full text-sm"
                    onClick={closeNavigation}
                  >
                    <WhatsAppIcon className="h-4 w-4 flex-shrink-0" />
                    <span>{site.ui.whatsapp}: {site.contact.whatsapp}</span>
                  </a>
                )}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
