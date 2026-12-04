import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useNavigate } from "react-router-dom";

const ScrollParallax = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "180%"]);
  const foregroundY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0C100D] text-white">
      <div className="mx-auto max-w-6xl px-4 pt-4">
        <button
          onClick={() => navigate("/")}
          className="rounded-xl border border-lime-400/30 px-4 py-2 text-xs text-lime-300 transition hover:bg-lime-400/10"
        >
          ← Back to Home
        </button>
      </div>

      <section
        ref={containerRef}
        className="relative mt-4 flex h-[75vh] min-h-[420px] items-center justify-center overflow-hidden sm:h-[80vh] sm:min-h-[480px]"
      >
        <motion.div
          style={{ y: backgroundY }}
          className="absolute inset-0 bg-gradient-to-b from-[#263B2B] via-[#17251A] to-[#0C100D]"
        />

        <motion.div
          style={{ y: backgroundY }}
          className="pointer-events-none absolute -left-20 top-16 h-64 w-64 rounded-full bg-lime-400/10 blur-[90px]"
        />

        <motion.div
          style={{ y: textY }}
          className="relative z-10 px-5 text-center"
        >
          <p className="mb-4 text-[11px] font-semibold tracking-[0.3em] text-lime-400 sm:text-xs">
            ANIMATION SERIES 14
          </p>

          <h1 className="text-4xl font-bold sm:text-6xl lg:text-7xl">
            Scroll <span className="text-lime-400">Parallax</span>
          </h1>

          <p className="mx-auto mt-4 max-w-md text-xs leading-6 text-[#B0BDB2] sm:text-sm">
            Scroll down and experience different layers moving at different
            speeds.
          </p>

          <div className="mt-7 animate-bounce text-xs text-lime-400">
            ↓ Scroll Down
          </div>
        </motion.div>

        <motion.div
          style={{ y: foregroundY }}
          className="absolute -bottom-16 left-0 h-40 w-full rounded-[50%] bg-[#151C16] sm:h-48"
        />
      </section>

      <section className="relative z-10 mx-auto max-w-4xl px-5 py-16 text-center sm:py-20">
        <p className="text-[11px] font-semibold tracking-[0.3em] text-lime-400 sm:text-xs">
          PARALLAX EFFECT
        </p>

        <h2 className="mt-4 text-2xl font-bold sm:text-4xl">
          Different Layers. Different Speeds.
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-xs leading-6 text-[#9CA99E] sm:text-sm">
          The background, text and foreground move at different speeds as you
          scroll. This creates a beautiful sense of depth.
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-7 rounded-xl bg-lime-400 px-5 py-2.5 text-xs font-semibold text-[#0C100D] transition hover:bg-lime-300"
        >
          Back to Home
        </button>
      </section>
    </div>
  );
};

export default ScrollParallax;
