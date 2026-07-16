"use client";

import { useState } from "react";
import Link from "next/link";
import siteData from "@/data/site.json";
import navData from "@/data/nav.json";
import servicesData from "@/data/services.json";
import { IconTwitter, IconGithub, IconLinkedin, IconDribbble, IconArrowUp } from "@/components/ui/Icons";

const socialIcons = {
  twitter: IconTwitter,
  github: IconGithub,
  linkedin: IconLinkedin,
  dribbble: IconDribbble,
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const year = new Date().getFullYear();

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="font-mono text-sm font-medium uppercase tracking-[0.15em] text-fg">
              <span className="text-accent">&gt;</span> {siteData.logoText}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg-dim">{siteData.description}</p>
            <div className="mt-6 flex items-center gap-4">
              {Object.entries(siteData.social).map(([key, url]) => {
                const Icon = socialIcons[key];
                if (!Icon) return null;
                return (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={key}
                    className="border border-border p-2 text-fg-dim transition-colors hover:border-accent hover:text-accent"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-fg-dim">Quick Links</h3>
            <ul className="mt-4 space-y-3">
              {navData.footerQuickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-fg hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-fg-dim">Services</h3>
            <ul className="mt-4 space-y-3">
              {servicesData.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="text-sm text-fg hover:text-accent">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-fg-dim">Resources</h3>
            <ul className="mt-4 space-y-3">
              {navData.footerResources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-fg hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="mt-8 font-mono text-xs uppercase tracking-[0.15em] text-fg-dim">Newsletter</h3>
            <form onSubmit={handleSubmit} className="mt-4 flex border border-border-strong focus-within:border-accent">
              <label htmlFor="footer-newsletter" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full bg-transparent px-3 py-2.5 text-sm text-fg placeholder:text-fg-dim focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 bg-accent px-3 font-mono text-xs uppercase tracking-[0.1em] text-bg"
              >
                Go
              </button>
            </form>
            {submitted && <p className="mt-2 font-mono text-xs text-accent">&gt; subscribed successfully</p>}
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row sm:px-8 lg:px-12">
          <p className="font-mono text-xs text-fg-dim">
            © {year} {siteData.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="font-mono text-xs text-fg-dim hover:text-accent">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="font-mono text-xs text-fg-dim hover:text-accent">
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="flex h-8 w-8 items-center justify-center border border-border-strong text-fg-dim transition-colors hover:border-accent hover:text-accent"
            >
              <IconArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
