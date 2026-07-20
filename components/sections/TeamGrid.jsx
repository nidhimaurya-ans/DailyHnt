// "use client";

// import Link from "next/link";
// import { motion } from "framer-motion";
// import StaggerContainer, { staggerItem } from "@/components/motion/StaggerContainer";

// function initials(name) {
//   return name
//     .split(" ")
//     .map((n) => n[0])
//     .join("");
// }

// export default function TeamGrid({ team }) {
//   return (
//     <StaggerContainer className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
//       {team.map((member) => (
//         <motion.div key={member.slug} variants={staggerItem}>
//           <Link
//             href={`/team/${member.slug}`}
//             className="group flex h-full flex-col gap-4 bg-bg p-8 transition-colors hover:bg-bg-raised"
//           >
//             <div className="flex h-20 w-20 items-center justify-center border border-border-strong font-heading text-2xl text-accent group-hover:border-accent">
//               {initials(member.name)}
//             </div>
//             <div>
//               <h3 className="font-heading text-lg font-medium text-fg group-hover:text-accent">{member.name}</h3>
//               <p className="mt-1 font-mono text-xs uppercase tracking-[0.1em] text-fg-dim">{member.role}</p>
//             </div>
//             <p className="text-sm leading-relaxed text-fg-dim">{member.bio}</p>
//           </Link>
//         </motion.div>
//       ))}
//     </StaggerContainer>
//   );
// }






"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import StaggerContainer, {
  staggerItem,
} from "@/components/motion/StaggerContainer";

export default function TeamGrid({ team }) {
  return (
    <StaggerContainer className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {team.map((member) => (
        <motion.div key={member.slug} variants={staggerItem}>
          <Link
            href={`/team/${member.slug}`}
            className="group block overflow-hidden rounded-2xl border border-border bg-bg transition-all duration-300 hover:-translate-y-2 hover:border-accent hover:bg-bg-raised"
          >
            {/* Team Image */}
            <div className="relative h-80 overflow-hidden">
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Role */}
              <div className="absolute left-5 top-5 rounded-full border border-accent bg-bg/80 px-4 py-1 font-mono text-xs uppercase tracking-[0.12em] text-accent backdrop-blur-sm">
                {member.role}
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="font-heading text-2xl font-medium text-fg transition-colors duration-300 group-hover:text-accent">
                {member.name}
              </h3>

              <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-fg-dim">
                {member.bio}
              </p>

              <div className="mt-6 flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.15em] text-accent">
                  View Profile →
                </span>

                <div className="h-10 w-10 rounded-full border border-border flex items-center justify-center text-accent transition-all duration-300 group-hover:border-accent group-hover:rotate-45">
                  →
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </StaggerContainer>
  );
}