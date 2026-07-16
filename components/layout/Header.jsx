"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import siteData from "@/data/site.json";
import navData from "@/data/nav.json";
import Button from "@/components/ui/Button";
import {
  IconCode,
  IconDevice,
  IconSearch,
  IconMail,
  IconShare,
  IconTerminal,
  IconLayers,
  IconGrid,
  IconMenu,
  IconClose,
} from "@/components/ui/Icons";

const iconMap = {
  code: IconCode,
  device: IconDevice,
  search: IconSearch,
  mail: IconMail,
  share: IconShare,
  terminal: IconTerminal,
  layers: IconLayers,
  grid: IconGrid,
};

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation. Adjusting state during render (rather than in
  // an effect) avoids an extra cascading render pass.
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMobileOpen(false);
    setMegaOpen(false);
  }

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-50 bg-bg transition-[border-color] duration-200 ${
        scrolled ? "border-b border-accent" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 sm:px-8 lg:px-12">
        <Link href="/" className="font-mono text-sm font-medium uppercase tracking-[0.15em] text-fg">
          <span className="text-accent">&gt;</span> {siteData.logoText}
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navData.primary.map((link) =>
            link.hasMegaMenu ? (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <Link
                  href={link.href}
                  aria-expanded={megaOpen}
                  className={`font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
                    isActive(link.href) ? "text-accent" : "text-fg hover:text-accent"
                  }`}
                >
                  {link.label}
                </Link>
                <AnimatePresence>
                  {megaOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 border border-border bg-bg pt-4"
                    >
                      <div className="grid grid-cols-2 gap-0.5 bg-border p-0.5">
                        {navData.servicesMenu.map((service) => {
                          const Icon = iconMap[service.icon] || IconGrid;
                          return (
                            <Link
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              className="group flex gap-3 bg-bg p-4 transition-colors hover:bg-bg-raised"
                            >
                              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                              <span>
                                <span className="block font-heading text-sm text-fg group-hover:text-accent">
                                  {service.title}
                                </span>
                                <span className="mt-1 block text-xs text-fg-dim">{service.description}</span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                      <Link
                        href="/services"
                        className="flex items-center justify-center border-t border-border bg-bg py-3 font-mono text-xs uppercase tracking-[0.15em] text-accent hover:bg-bg-raised"
                      >
                        View all services &gt;
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={`font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
                  isActive(link.href) ? "text-accent" : "text-fg hover:text-accent"
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="hidden lg:block">
          <Button href={navData.cta.href} variant="primary" className="text-xs">
            {navData.cta.label}
          </Button>
        </div>

        <button
          type="button"
          className="p-2 text-fg lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <IconClose className="h-6 w-6" /> : <IconMenu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 top-16 z-40 flex flex-col overflow-y-auto bg-bg lg:hidden"
          >
            <nav className="flex flex-1 flex-col gap-1 p-6" aria-label="Mobile">
              {navData.primary.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`border-b border-border py-4 font-heading text-2xl ${
                    isActive(link.href) ? "text-accent" : "text-fg"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {navData.servicesMenu.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="py-2 pl-4 font-mono text-xs uppercase tracking-[0.1em] text-fg-dim hover:text-accent"
                >
                  &gt; {service.title}
                </Link>
              ))}
              <div className="mt-6">
                <Button href={navData.cta.href} variant="primary" className="w-full justify-center">
                  {navData.cta.label}
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
