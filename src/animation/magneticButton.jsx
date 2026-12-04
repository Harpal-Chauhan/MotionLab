import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useNavigate } from "react-router-dom";

const MagneticButton = () => {
  const navigate = useNavigate();
  const buttonRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, {
    stiffness: 150,
    damping: 12,
  });

  const springY = useSpring(mouseY, {
    stiffness: 150,
    damping: 12,
  });

  const handleMouseMove = (event) => {
    if (!buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();

    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    mouseX.set(x * 0.35);
    mouseY.set(y * 0.35);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0C100D] px-4 py-4 text-white lg:h-screen lg:overflow-hidden">
      <div className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-lime-400/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-[120px]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-32px)] max-w-5xl flex-col lg:h-full lg:min-h-0">
        <header className="flex shrink-0 items-center justify-between">
          <h2 className="text-xl font-black tracking-tight">
            Motion<span className="text-lime-400">Lab.</span>
          </h2>
          <span className="text-xs text-[#9CA99E]">17 / MAGNETIC BUTTON</span>
        </header>

        <main className="flex flex-1 flex-col items-center justify-center py-8 text-center">
          <p className="mb-3 text-[11px] font-bold tracking-[0.22em] text-lime-400">
            ANIMATION SERIES / 17
          </p>

          <h1 className="text-4xl font-black sm:text-5xl lg:text-6xl">
            Magnetic <span className="text-lime-400">Button.</span>
          </h1>

          <p className="mt-4 max-w-md text-sm leading-6 text-[#9CA99E]">
            Move your cursor near the button and watch it follow your movement
            with a smooth magnetic effect.
          </p>

          {/* Magnetic Button Preview */}
          <div className="mt-12 flex min-h-[190px] w-full items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-[#151C16] p-5 sm:mt-14">
            <motion.div
              ref={buttonRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ x: springX, y: springY }}
              className="rounded-2xl"
            >
              <motion.button
                whileTap={{ scale: 0.94 }}
                className="rounded-2xl bg-lime-400 px-7 py-4 text-sm font-bold text-[#0C100D] shadow-[0_0_40px_rgba(163,230,53,0.2)] transition-colors hover:bg-lime-300 sm:px-10 sm:py-5 sm:text-base"
              >
                Move Your Cursor ✦
              </motion.button>
            </motion.div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {["useMotionValue", "useSpring", "Mouse Tracking"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-lime-400/20 bg-lime-400/5 px-3 py-1.5 text-[11px] text-lime-300"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="mt-5 text-[11px] tracking-widest text-[#829087]">
            INTERACTIVE MAGNETIC EFFECT
          </p>
        </main>

        <footer className="flex shrink-0 items-center justify-between border-t border-white/10 py-3">
          <button
            onClick={() => navigate("/")}
            className="rounded-xl border border-white/10 px-4 py-2.5 text-xs text-[#9CA99E] transition hover:border-lime-400/40 hover:text-lime-300"
          >
            ← Back to Home
          </button>

          <span className="text-[11px] text-[#829087]">
            Follow the Movement <span className="text-lime-400">✦</span>
          </span>
        </footer>
      </div>
    </div>
  );
};

export default MagneticButton;