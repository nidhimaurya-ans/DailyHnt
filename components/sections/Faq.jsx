// import SectionHeading from "@/components/ui/SectionHeading";
// import Accordion from "@/components/ui/Accordion";
// import FadeInUp from "@/components/motion/FadeInUp";
// import MotionInView from "@/components/motion/MotionInView";

// export default function Faq({ faqs, eyebrow = " FAQ", title = "Questions worth answering up front." }) {
//   return (
//     <section id="faq" className="border-b border-border bg-bg py-24">
//       <div className="mx-auto max-w-[1440px] px-6 sm:px-8 lg:px-12">
//         <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr]">
//           <SectionHeading eyebrow={eyebrow} title={title} />
//           <MotionInView delay={0.1}>
//             <FadeInUp>
//               <Accordion items={faqs} />
//             </FadeInUp>
//           </MotionInView>
//         </div>
//       </div>
//     </section>
//   );
// }

import SectionHeading from "@/components/ui/SectionHeading";
import Accordion from "@/components/ui/Accordion";
import FadeInUp from "@/components/motion/FadeInUp";
import MotionInView from "@/components/motion/MotionInView";

export default function Faq({
  faqs,
  eyebrow = "FAQ",
  title = "Questions worth answering up front.",
}) {
  return (
    <section id="faq" className="border-b border-border bg-bg py-24">
      <div className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-12">
        {/* Center Heading */}
        <div className="text-center">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            className="items-center text-center"
          />
        </div>

        {/* FAQ */}
        <MotionInView delay={0.1}>
          <FadeInUp>
            <div className="mx-auto mt-14 max-w-3xl">
              <Accordion items={faqs} />
            </div>
          </FadeInUp>
        </MotionInView>
      </div>
    </section>
  );
}