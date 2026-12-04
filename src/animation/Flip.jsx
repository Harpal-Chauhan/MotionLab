import React, { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const Flip = () => {
  const navigate = useNavigate();
  const [replayKey, setReplayKey] = useState(0);

  const replay = () => setReplayKey((prev) => prev + 1);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0C100D] px-4 py-4 text-white lg:h-screen lg:overflow-hidden">
      <div className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-lime-400/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-[120px]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-32px)] max-w-6xl flex-col lg:h-full lg:min-h-0">
        <header className="flex shrink-0 items-center justify-between">
          <h2 className="text-xl font-black tracking-tight">
            Motion<span className="text-lime-400">Lab.</span>
          </h2>
          <span className="text-xs text-[#9CA99E]">09 / FLIP</span>
        </header>

        <main className="grid flex-1 content-center items-center gap-7 py-6 md:grid-cols-2 lg:gap-12 lg:py-3">
          <motion.div
            key={replayKey}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-3 text-[11px] font-bold tracking-[0.22em] text-lime-400">
              ANIMATION SERIES / 09
            </p>

            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Turn It
              <br />
              <span className="text-lime-400">Around.</span>
            </h1>

            <p className="mt-4 max-w-md text-sm leading-6 text-[#9CA99E]">
              Flip animation creates a 3D card rotation effect. The front side
              rotates away to reveal the back side.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {["RotateY", "3D Transform", "Perspective", "Backface"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-lime-400/20 bg-lime-400/5 px-3 py-1.5 text-[11px] text-lime-300"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </motion.div>

          <div className="rounded-3xl border border-white/10 bg-[#151C16] p-4 shadow-2xl sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs font-bold tracking-widest text-lime-400">
                LIVE PREVIEW
              </p>
              <span className="h-2 w-2 rounded-full bg-lime-400" />
            </div>

            <div className="flex min-h-[190px] items-center justify-center rounded-2xl border border-white/5 bg-[#0C100D] p-4">
              <div
                className="relative h-36 w-full max-w-[230px]"
                style={{ perspective: 1000 }}
              >
                <motion.div
                  key={replayKey}
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: 180 }}
                  transition={{
                    duration: 2,
                    delay: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative h-full w-full"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Front Side */}
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-lime-400/20 bg-[#151C16] text-center"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <span className="text-4xl text-lime-400">✦</span>
                    <h3 className="mt-2 text-lg font-bold">Front Side</h3>
                    <p className="mt-1 text-xs text-[#9CA99E]">
                      Welcome to MotionLab
                    </p>
                  </div>

                  {/* Back Side */}
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-lime-400/20 bg-lime-400 text-center text-[#101610]"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    <span className="text-4xl">🚀</span>
                    <h3 className="mt-2 text-lg font-bold">Back Side</h3>
                    <p className="mt-1 text-xs text-[#253525]">
                      Keep Learning!
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="mt-4 border-t border-white/10 pt-3">
              <p className="text-[11px] text-[#829087]">ROTATION</p>
              <p className="mt-1 text-sm font-bold text-white">0° → 180°</p>
            </div>
          </div>
        </main>

        <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 py-3">
          <button
            onClick={() => navigate("/")}
            className="rounded-xl border border-white/10 px-4 py-2.5 text-xs text-[#9CA99E] transition hover:border-lime-400/40 hover:text-lime-300"
          >
            ← Back to Home
          </button>

          <button
            onClick={replay}
            className="rounded-xl bg-lime-400 px-4 py-2.5 text-xs font-bold text-black transition hover:bg-lime-300"
          >
            Replay Animation ↻
          </button>
        </footer>
      </div>
    </div>
  );
};

export default Flip;
