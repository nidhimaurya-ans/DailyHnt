// "use client";

// import { motion } from "framer-motion";

// /**
//  * Infinite auto-scrolling marquee row for trusted-logo wordmarks.
//  * Duplicates the item list once so the loop is seamless.
//  */
// export default function MarqueeRow({ items = [], speed = 28, className = "" }) {
//   const loopItems = [...items, ...items];

//   return (
//     <div className={`relative overflow-hidden ${className}`}>
//       <motion.div
//         className="flex w-max items-center gap-16"
//         animate={{ x: ["0%", "-50%"] }}
//         transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
//       >
//         {loopItems.map((item, i) => (
//           <span
//             key={`${item}-${i}`}
//             className="font-mono text-lg uppercase tracking-[0.15em] text-fg-dim whitespace-nowrap"
//           >
//             {item}
//           </span>
//         ))}
//       </motion.div>
//     </div>
//   );
// }



"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/**
 * Infinite auto-scrolling marquee for brand logos.
 */
export default function MarqueeRow({
  items = [],
  speed = 28,
  className = "",
}) {
  const loopItems = [...items, ...items];

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="flex w-max items-center gap-16"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {loopItems.map((logo, index) => (
          <div
            key={`${logo.name}-${index}`}
            className="flex h-20 w-40 items-center justify-center shrink-0"
          >
           <Image
  src={logo.src}
  alt={logo.name}
  width={160}
  height={80}
  className="h-12 w-auto object-contain transition-opacity duration-300 hover:opacity-100"
  unoptimized
/>
          </div>
        ))}
      </motion.div>
    </div>
  );
}