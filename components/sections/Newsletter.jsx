"use client";

import { useState } from "react";
import TerminalLabel from "@/components/ui/TerminalLabel";
import Button from "@/components/ui/Button";
import FadeInUp from "@/components/motion/FadeInUp";

export default function Newsletter({ data }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <section className="border-b border-border bg-bg-raised py-24">
      <FadeInUp className="mx-auto flex max-w-[1440px] flex-col items-center gap-6 px-6 text-center sm:px-8 lg:px-12">
        <TerminalLabel>{data.eyebrow}</TerminalLabel>
        <h2 className="max-w-2xl text-balance font-heading text-3xl font-medium text-fg sm:text-4xl">
          {data.headline}
        </h2>
        <p className="max-w-xl text-sm leading-relaxed text-fg-dim sm:text-base">{data.body}</p>

        <form
          onSubmit={handleSubmit}
          className="mt-4 flex w-full max-w-md flex-col gap-3 sm:flex-row sm:gap-0"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={data.placeholder}
            className="w-full border border-border-strong bg-bg px-4 py-3.5 text-sm text-fg placeholder:text-fg-dim focus:outline-none focus:border-accent sm:border-r-0"
          />
          <Button type="submit" variant="primary" className="shrink-0">
            {data.cta}
          </Button>
        </form>
        {submitted && <p className="font-mono text-xs text-accent">&gt; subscribed successfully</p>}
      </FadeInUp>
    </section>
  );
}
