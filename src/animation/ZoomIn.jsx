import React, { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const ZoomIn = () => {
  const navigate = useNavigate();
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0C100D] px-4 py-4 text-white lg:h-screen lg:overflow-hidden">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-80 w-80 rounded-full bg-lime-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-80 w-80 rounded-full bg-emerald-400/10 blur-[100px]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-32px)] max-w-6xl flex-col lg:h-full lg:min-h-0">
        {/* Header */}
        <header className="flex shrink-0 items-center justify-between border-b border-white/10 pb-3">
          <h2 className="text-xl font-bold tracking-tight">
            Motion<span className="text-lime-400">Lab.</span>
          </h2>

          <span className="rounded-full border border-lime-400/20 bg-lime-400/5 px-3 py-1.5 text-[11px] text-lime-300">
            03 / ZOOM IN
          </span>
        </header>

        {/* Main Section */}
        <main className="grid flex-1 content-center items-center gap-7 py-6 md:grid-cols-2 lg:gap-12 lg:py-3">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-lime-400">
              Animation Series
            </span>

            <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Get
              <br />
              <span className="text-lime-400">Closer.</span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-6 text-[#9CA99E]">
              Make elements appear with a smooth zoom effect. Explore scale
              transitions and create engaging visual experiences.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["Scale", "Opacity", "Duration"].map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-[#B5C2B7]"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Animation Preview */}
          <div className="relative">
            <div className="absolute -inset-1 rounded-[2rem] bg-lime-400/10 blur-2xl" />

            <div className="relative rounded-3xl border border-white/10 bg-[#151C16] p-4 shadow-2xl sm:p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex gap-2">
                  <span className="h-2 w-2 rounded-full bg-red-400" />
                  <span className="h-2 w-2 rounded-full bg-yellow-400" />
                  <span className="h-2 w-2 rounded-full bg-lime-400" />
                </div>

                <span className="text-[11px] tracking-widest text-[#829087]">
                  LIVE PREVIEW
                </span>
              </div>

              <div className="flex min-h-[190px] items-center justify-center overflow-hidden py-5 sm:min-h-[210px]">
                <motion.div
                  key={replayKey}
                  initial={{ opacity: 0, scale: 0.2 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 1.3,
                    delay: 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex h-32 w-32 flex-col items-center justify-center rounded-3xl border border-lime-300/30 bg-lime-300/10 text-center sm:h-36 sm:w-36"
                >
                  <span className="text-4xl text-lime-300">✳</span>
                  <h2 className="mt-2 text-base font-bold">Zoom In</h2>
                </motion.div>
              </div>

              <div className="flex justify-between border-t border-white/10 pt-4 text-[11px] text-[#829087]">
                <span>Motion for React</span>
                <span className="text-lime-400">Scale: 0.2 → 1</span>
              </div>
            </div>
          </div>
        </main>

        {/* Bottom Buttons */}
        <footer className="flex shrink-0 flex-wrap justify-between gap-3 border-t border-white/10 py-3">
          <button
            onClick={() => navigate("/")}
            className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-[#B5C2B7] transition hover:bg-white/10"
          >
            ← Back to Home
          </button>

          <button
            onClick={() => setReplayKey((prev) => prev + 1)}
            className="rounded-xl bg-lime-400 px-4 py-2.5 text-xs font-bold text-[#101610] transition hover:-translate-y-1 hover:bg-lime-300"
          >
            Replay Animation ↻
          </button>
        </footer>
      </div>
    </div>
  );
};

export default ZoomIn;
