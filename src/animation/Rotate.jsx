import React, { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const Rotate = () => {
  const navigate = useNavigate();
  const [replayKey, setReplayKey] = useState(0);

  const replay = () => setReplayKey((prev) => prev + 1);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0C100D] px-4 py-4 text-white lg:h-screen lg:overflow-hidden">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-lime-400/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-[120px]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-32px)] max-w-6xl flex-col lg:h-full lg:min-h-0">
        {/* Header */}
        <header className="flex shrink-0 items-center justify-between">
          <h2 className="text-xl font-black tracking-tight">
            Motion<span className="text-lime-400">Lab.</span>
          </h2>

          <span className="text-xs text-[#9CA99E]">04 / ROTATE</span>
        </header>

        {/* Main Section */}
        <main className="grid flex-1 content-center items-center gap-7 py-6 md:grid-cols-2 lg:gap-12 lg:py-3">
          {/* Left Content */}
          <motion.div
            key={replayKey}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-3 text-[11px] font-bold tracking-[0.22em] text-lime-400">
              ANIMATION SERIES / 04
            </p>

            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Keep It
              <br />
              <span className="text-lime-400">Spinning.</span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-6 text-[#9CA99E]">
              Add movement to your interface with smooth rotation effects.
              Explore how elements rotate using Motion for React.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {["Rotation", "Duration", "Repeat"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-lime-400/20 bg-lime-400/5 px-3 py-1.5 text-[11px] text-lime-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Animation Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -inset-1 rounded-[2rem] bg-lime-400/10 blur-2xl" />

            <div className="relative rounded-3xl border border-white/10 bg-[#151C16] p-4 shadow-2xl sm:p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex gap-2">
                  <span className="h-2 w-2 rounded-full bg-red-400" />
                  <span className="h-2 w-2 rounded-full bg-yellow-400" />
                  <span className="h-2 w-2 rounded-full bg-lime-400" />
                </div>

                <span className="text-[11px] tracking-widest text-[#829087]">
                  LIVE PREVIEW
                </span>
              </div>

              <div className="flex min-h-[190px] items-center justify-center overflow-hidden py-5">
                <motion.div
                  key={replayKey}
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="flex h-28 w-28 items-center justify-center rounded-3xl border border-lime-300/30 bg-lime-300/10 text-5xl text-lime-300 sm:h-32 sm:w-32"
                >
                  ✳
                </motion.div>
              </div>

              <div className="flex flex-wrap justify-between gap-2 border-t border-white/10 pt-3 text-[11px] text-[#829087]">
                <span>Motion for React</span>
                <span className="text-lime-400">Rotate: 0° → 360°</span>
              </div>
            </div>
          </motion.div>
        </main>

        {/* Bottom Buttons */}
        <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 py-3">
          <button
            onClick={() => navigate("/")}
            className="rounded-xl border border-white/10 px-4 py-2.5 text-xs text-[#9CA99E] transition hover:border-lime-400/40 hover:text-lime-300"
          >
            ← Back to Home
          </button>

          <button
            onClick={replay}
            className="rounded-xl bg-lime-400 px-4 py-2.5 text-xs font-bold text-[#101610] transition hover:bg-lime-300"
          >
            Replay Animation ↻
          </button>
        </footer>
      </div>
    </div>
  );
};

export default Rotate;