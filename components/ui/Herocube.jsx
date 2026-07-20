"use client";

import { motion } from "framer-motion";

export default function HeroCube() {
  return (
    <div className="relative flex h-[520px] w-full items-center justify-center overflow-hidden">

      {/* Background Grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(163,230,53,.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(163,230,53,.15) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
          transform: "perspective(800px) rotateX(70deg) scale(1.8)",
          transformOrigin: "center",
        }}
      />

      {/* Floating Particles */}
      {[...Array(24)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1.5 w-1.5 rounded-full bg-accent"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 2.2, 1],
            y: [-8, 8, -8],
          }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
          }}
        />
      ))}

      {/* Outer Wireframe Cube */}
      <motion.div
        animate={{
          rotateY: [0, 360],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="relative h-64 w-64"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front */}
        <div className="absolute inset-0 border border-accent/40 bg-accent/5 shadow-[0_0_40px_rgba(163,230,53,.25)]" />

        {/* Back */}
        <div
          className="absolute inset-0 border border-accent/20"
          style={{
            transform: "translateZ(-70px)",
          }}
        />

        {/* Left */}
        <div
          className="absolute inset-0 border border-accent/20"
          style={{
            transform: "rotateY(90deg) translateZ(70px)",
          }}
        />

        {/* Right */}
        <div
          className="absolute inset-0 border border-accent/20"
          style={{
            transform: "rotateY(90deg) translateZ(-70px)",
          }}
        />

        {/* Top */}
        <div
          className="absolute inset-0 border border-accent/20"
          style={{
            transform: "rotateX(90deg) translateZ(70px)",
          }}
        />

        {/* Bottom */}
        <div
          className="absolute inset-0 border border-accent/20"
          style={{
            transform: "rotateX(90deg) translateZ(-70px)",
          }}
        />

        {/* Inner Cube */}
        <motion.div
          animate={{
            y: [-12, 12, -12],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
          }}
          className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 border border-accent bg-accent/20 shadow-[0_0_70px_rgba(163,230,53,.45)]"
        />

        {/* Glow */}
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [.4, .8, .4],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/20 blur-3xl"
        />
      </motion.div>
    </div>
  );
}