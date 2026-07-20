// "use client";

// import { motion } from "framer-motion";
// import SectionHeading from "@/components/ui/SectionHeading";
// import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";

// export default function WhyChooseUs({ data }) {
//   return (
//     <section className="border-b border-border bg-bg-raised py-24">
//       <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
//         <SectionHeading eyebrow={data.eyebrow} title={data.headline} />

//         <StaggerContainer className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
//           {data.reasons.map((reason, i) => (
//             <motion.div
//               key={reason.title}
//               variants={staggerItem}
//               className="border border-border bg-bg p-8 transition-colors hover:border-accent"
//             >
//               <span className="font-mono text-xs text-fg-dim">{String(i + 1).padStart(2, "0")}</span>
//               <h3 className="mt-4 font-heading text-xl font-medium text-fg">{reason.title}</h3>
//               <p className="mt-3 text-sm leading-relaxed text-fg-dim">{reason.description}</p>
//             </motion.div>
//           ))}
//         </StaggerContainer>
//       </div>
//     </section>
//   );
// }




"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerContainer, {
  staggerItem,
} from "@/components/motion/StaggerContainer";

import {
  IconCode,
  IconDevice,
  IconSearch,
  IconMail,
  IconShare,
  IconTerminal,
  IconLayers,
  IconGrid,
} from "@/components/ui/Icons";
import Link from "next/link";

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

export default function WhyChooseUs({ data }) {
  const left = data.reasons.slice(0, 2);
  const right = data.reasons.slice(2, 4);

  return (
    <section className="border-b border-border bg-bg-raised py-24">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">

        <SectionHeading
          eyebrow={data.eyebrow}
          title={data.headline}
          body={data.subcopy}
        />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[1fr_520px_1fr]">

          {/* LEFT */}
          <StaggerContainer className="space-y-10">
            {left.map((reason) => {
              const Icon = iconMap[reason.icon] || IconGrid;

              return (
                <motion.div
                  key={reason.title}
                  variants={staggerItem}
                  className="group text-center lg:text-right text-left"
                >
                 <div className="flex justify-center">
  <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-bg transition-all duration-300 group-hover:border-accent group-hover:text-accent">
    <Icon className="h-6 w-6" />
  </div>
</div>

                  <h3 className="mt-5 font-heading text-xl text-fg text-left">
                    {reason.title}
                  </h3>

                  <p className="mt-3  text-left text-sm leading-relaxed text-fg-dim">
                    {reason.description}
                  </p>
                </motion.div>
              );
            })}
          </StaggerContainer>

          {/* CENTER */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <div className="relative">

           

              {/* Image */}
              <div className="relative overflow-hidden border border-border bg-bg">
                <Image
                  src={data.image}
                  alt="Why Choose Us"
                  width={460}
                  height={520}
                  className="object-cover"
                />
              </div>
            </div>

           <Link
  href="/contact"
  className="mt-10 inline-flex rounded-md bg-accent px-8 py-3 font-medium text-black transition hover:scale-105"
>
  {data.buttonText || "Get Started"}
</Link>
          </motion.div>

          {/* RIGHT */}
          <StaggerContainer className="space-y-10">
            {right.map((reason) => {
              const Icon = iconMap[reason.icon] || IconGrid;

              return (
                <motion.div
                  key={reason.title}
                  variants={staggerItem}
                  className="group text-center lg:text-left"
                >
                 <div className="flex justify-center">
  <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-bg transition-all duration-300 group-hover:border-accent group-hover:text-accent">
    <Icon className="h-6 w-6" />
  </div>
</div>

                  <h3 className="mt-5  font-heading text-xl text-fg">
                    {reason.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-fg-dim">
                    {reason.description}
                  </p>
                </motion.div>
              );
            })}
          </StaggerContainer>

        </div>
      </div>
    </section>
  );
}