import React, { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const Drag = () => {
  const navigate = useNavigate();
  const [resetKey, setResetKey] = useState(0);

  const resetDrag = () => setResetKey((prev) => prev + 1);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0C100D] px-4 py-4 text-white lg:h-screen lg:overflow-hidden">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-72 w-72 rounded-full bg-lime-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-72 w-72 rounded-full bg-emerald-400/10 blur-[100px]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-32px)] max-w-6xl flex-col lg:h-full lg:min-h-0">
        {/* Header */}
        <header className="flex shrink-0 items-center justify-between border-b border-white/10 pb-3">
          <h2 className="text-lg font-black tracking-tight">
            Motion<span className="text-lime-400">Lab.</span>
          </h2>

          <span className="rounded-full border border-lime-400/20 bg-lime-400/5 px-3 py-1.5 text-[11px] text-lime-300">
            11 / DRAG
          </span>
        </header>

        {/* Main Section */}
        <main className="grid flex-1 content-center items-center gap-7 py-6 md:grid-cols-2 lg:gap-12 lg:py-3">
          {/* Left Content */}
          <motion.div
            key={resetKey}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-4 text-xs font-bold tracking-[0.2em] text-lime-400">
              ANIMATION SERIES / 11
            </p>

            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Move It
              <br />
              <span className="text-lime-400">Your Way.</span>
            </h1>

            <p className="mt-4 max-w-sm text-sm leading-6 text-[#9CA99E]">
              Drag animation lets users click or touch an element and move it
              freely inside a defined area.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {["Drag", "Constraints", "Elasticity", "WhileDrag"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-lime-400/20 bg-lime-400/5 px-3 py-1.5 text-[11px] text-lime-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Animation Preview */}
          <div className="relative min-w-0">
            <div className="absolute -inset-1 rounded-3xl bg-lime-400/10 blur-xl" />

            <div className="relative rounded-3xl border border-white/10 bg-[#151C16] p-4 shadow-2xl sm:p-5">
              <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                <p className="text-[11px] font-bold tracking-widest text-lime-400">
                  LIVE PREVIEW
                </p>
                <span className="h-2 w-2 rounded-full bg-lime-400" />
              </div>

              <div
                key={resetKey}
                className="flex min-h-[190px] items-center justify-center overflow-hidden rounded-2xl border border-dashed border-lime-400/20 bg-[#0C100D] p-4"
              >
                <motion.div
                  drag
                  dragConstraints={{
                    left: -45,
                    right: 45,
                    top: -45,
                    bottom: 45,
                  }}
                  dragElastic={0.15}
                  whileDrag={{ scale: 1.08, cursor: "grabbing" }}
                  whileHover={{ scale: 1.04 }}
                  className="flex h-24 w-24 cursor-grab touch-none flex-col items-center justify-center rounded-2xl border border-lime-400/30 bg-lime-400/10 text-center shadow-lg shadow-lime-400/10"
                >
                  <span className="text-3xl text-lime-400">✥</span>
                  <h3 className="mt-2 text-sm font-bold">Drag Me</h3>
                </motion.div>
              </div>

              <div className="mt-4 border-t border-white/10 pt-3">
                <p className="text-[10px] tracking-widest text-[#829087]">
                  INTERACTION
                </p>
                <p className="mt-1 text-sm font-bold text-white">
                  Click + Hold + Move
                </p>
                <p className="mt-1 text-xs leading-5 text-[#829087]">
                  Drag the card in any direction inside the preview area.
                </p>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="flex shrink-0 flex-col-reverse justify-center gap-2 border-t border-white/10 pt-3 sm:flex-row">
          <button
            onClick={() => navigate("/")}
            className="rounded-lg border border-white/10 px-6 py-2.5 text-xs font-semibold text-[#9CA99E] transition hover:border-lime-400/40 hover:text-lime-300"
          >
            ← Back to Home
          </button>

          <button
            onClick={resetDrag}
            className="rounded-lg bg-lime-400 px-6 py-2.5 text-xs font-bold text-black transition hover:bg-lime-300"
          >
            Reset Drag ↻
          </button>
        </footer>
      </div>
    </div>
  );
};

export default Drag;
