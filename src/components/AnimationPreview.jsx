import React from "react";
import { motion } from "motion/react";

const presets = {
  "Fade In": {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
  },
  "Slide Up": {
    initial: { opacity: 0, y: 80 },
    animate: { opacity: 1, y: 0 },
  },
  "Zoom In": {
    initial: { opacity: 0, scale: 0.2 },
    animate: { opacity: 1, scale: 1 },
  },
  Rotate: {
    initial: { rotate: 0 },
    animate: { rotate: 360 },
  },
  Bounce: {
    initial: { y: 0 },
    animate: { y: [0, -60, 0] },
  },
  "Slide Left": {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
  },
  "Slide Right": {
    initial: { opacity: 0, x: -100 },
    animate: { opacity: 1, x: 0 },
  },
  Flip: {
    initial: { rotateY: 180 },
    animate: { rotateY: 0 },
  },
  Scale: {
    initial: { scale: 0.1 },
    animate: { scale: 1 },
  },
  "Infinite Loop": {
    initial: { rotate: 0 },
    animate: { rotate: 360 },
  },
};

const AnimationPreview = ({
  animation,
  duration = 1,
  delay = 0,
  repeat = false,
  replayKey = 0,
}) => {
  const selected = presets[animation] || presets["Fade In"];

  const isInfinite = repeat || animation === "Infinite Loop";

  const isRotation = animation === "Rotate" || animation === "Infinite Loop";

  return (
    <div
      className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-2xl border border-lime-400/15 bg-[#151C16] p-5 sm:min-h-[350px] sm:p-6"
      style={{ perspective: "1000px" }}
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute h-48 w-48 rounded-full bg-lime-400/10 blur-[80px]" />

      {/* Animation Preview */}
      <motion.div
        key={replayKey}
        initial={selected.initial}
        animate={selected.animate}
        transition={{
          duration,
          delay,
          repeat: isInfinite ? Infinity : 0,
          ease: isRotation ? "linear" : "easeInOut",
        }}
        className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-lime-400/30 bg-[#0C100D] text-4xl text-lime-400 shadow-[0_0_50px_rgba(163,230,53,0.1)] sm:h-32 sm:w-32 sm:text-5xl"
      >
        ✳
      </motion.div>

      {/* Preview Label */}
      <div className="absolute bottom-4 left-0 right-0 text-center">
        <p className="text-[10px] font-semibold tracking-[0.2em] text-[#829087] sm:text-xs">
          {animation.toUpperCase()} PREVIEW
        </p>
      </div>
    </div>
  );
};

export default AnimationPreview;
