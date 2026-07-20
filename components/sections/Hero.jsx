// "use client";

// import { motion } from "framer-motion";
// import Button from "@/components/ui/Button";

// /**
//  * Homepage hero: grid-line background, monospace eyebrow, huge grotesk
//  * headline, terminal-style CTAs, and a scroll indicator.
//  */
// export default function Hero({ data }) {
//   const { eyebrow, headline, subcopy, primaryCta, secondaryCta, meta } = data;

//   return (
//     <section className="relative overflow-hidden border-b border-border bg-bg">
//       <div className="absolute inset-0 bg-grid bg-grid-fade" aria-hidden="true" />
//       <div className="absolute inset-0 scanlines opacity-40" aria-hidden="true" />

//       <div className="relative mx-auto flex min-h-[88vh] max-w-[1440px] flex-col justify-center px-6 py-28 sm:px-8 lg:px-12">
//         <motion.span
//           initial={{ opacity: 0, y: 12 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
//           className="font-mono text-sm uppercase tracking-[0.2em] text-accent"
//         >
//           {eyebrow}
//         </motion.span>

//         <motion.h1
//           initial={{ opacity: 0, y: 24 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
//           className="mt-6 max-w-4xl text-balance font-heading text-4xl font-medium leading-[1.05] text-fg sm:text-6xl md:text-7xl"
//         >
//           {headline}
//         </motion.h1>

//         <motion.p
//           initial={{ opacity: 0, y: 24 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
//           className="mt-6 max-w-xl text-balance text-base leading-relaxed text-fg-dim sm:text-lg"
//         >
//           {subcopy}
//         </motion.p>

//         <motion.div
//           initial={{ opacity: 0, y: 24 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
//           className="mt-10 flex flex-wrap items-center gap-4"
//         >
//           <Button href={primaryCta.href} variant="primary">
//             {primaryCta.label}
//           </Button>
//           <Button href={secondaryCta.href} variant="secondary" prompt={false}>
//             {secondaryCta.label}
//           </Button>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.6, delay: 0.45 }}
//           className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-border pt-6 font-mono text-xs uppercase tracking-[0.1em] text-fg-dim"
//         >
//           {meta.map((item) => (
//             <span key={item} className="flex items-center gap-2">
//               <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
//               {item}
//             </span>
//           ))}
//         </motion.div>
//       </div>

     
//     </section>
//   );
// }






"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Button from "@/components/ui/Button";

export default function Hero({ data }) {
  const {
    eyebrow,
    headline,
    subcopy,
    primaryCta,
    secondaryCta,
    meta,
    heroImage, // <-- add this
  } = data;

  return (
    <section className="relative overflow-hidden border-b border-border bg-bg">
      <div
        className="absolute inset-0 bg-grid bg-grid-fade"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 scanlines opacity-40"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 py-28 sm:px-8 lg:px-12">
        <div className="grid min-h-[88vh] items-center gap-16 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-mono text-sm uppercase tracking-[0.2em] text-accent"
            >
              {eyebrow}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 max-w-4xl text-balance font-heading text-4xl font-medium leading-[1.05] text-fg sm:text-6xl md:text-7xl"
            >
              {headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 max-w-xl text-balance text-base leading-relaxed text-fg-dim sm:text-lg"
            >
              {subcopy}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Button href={primaryCta.href} variant="primary">
                {primaryCta.label}
              </Button>

              <Button
                href={secondaryCta.href}
                variant="secondary"
                prompt={false}
              >
                {secondaryCta.label}
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-border pt-6 font-mono text-xs uppercase tracking-[0.1em] text-fg-dim"
            >
              {meta.map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 bg-accent"
                    aria-hidden="true"
                  />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <Image
              src="https://cdni.iconscout.com/illustration/premium/thumb/company-headquarters-and-branches-illustration-svg-download-png-5207326.png"
              alt="Hero Illustration"
              width={650}
              height={650}
              priority
              className="h-auto w-full max-w-[600px] object-contain"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}