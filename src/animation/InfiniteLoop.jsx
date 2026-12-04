import React from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const InfiniteLoop = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0C100D] px-4 py-4 text-white lg:h-screen lg:overflow-hidden">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-lime-400/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-[120px]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-32px)] max-w-5xl flex-col lg:h-full lg:min-h-0">
        <header className="flex shrink-0 items-center justify-between">
          <h2 className="text-xl font-black tracking-tight">
            Motion<span className="text-lime-400">Lab.</span>
          </h2>
          <span className="text-xs text-[#9CA99E]">16 / INFINITE LOOP</span>
        </header>

        <main className="flex flex-1 flex-col items-center justify-center py-6 text-center">
          <p className="mb-3 text-[11px] font-bold tracking-[0.22em] text-lime-400">
            ANIMATION SERIES / 16
          </p>

          <h1 className="text-4xl font-black sm:text-5xl lg:text-6xl">
            Infinite <span className="text-lime-400">Loop.</span>
          </h1>

          <p className="mt-4 max-w-md text-sm leading-6 text-[#9CA99E]">
            Watch elements move continuously with Motion for React.
          </p>

          {/* Infinite Animations */}
          <div className="mt-10 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
            {/* Rotating Animation */}
            <div className="flex flex-col items-center gap-3 rounded-3xl border border-white/10 bg-[#151C16] p-5">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="flex h-24 w-24 items-center justify-center rounded-3xl border border-lime-400/30 bg-[#0C100D] text-5xl text-lime-400"
              >
                ✳
              </motion.div>
              <p className="text-xs font-bold text-white">Rotate</p>
              <p className="text-[11px] text-[#829087]">360° Continuous</p>
            </div>

            {/* Floating Animation */}
            <div className="flex flex-col items-center gap-3 rounded-3xl border border-white/10 bg-[#151C16] p-5">
              <motion.div
                animate={{ y: [0, -16, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex h-24 w-24 items-center justify-center rounded-3xl border border-lime-400/30 bg-[#0C100D] text-5xl text-lime-400"
              >
                ∞
              </motion.div>
              <p className="text-xs font-bold text-white">Float</p>
              <p className="text-[11px] text-[#829087]">Y Axis Movement</p>
            </div>

            {/* Scaling Animation */}
            <div className="flex flex-col items-center gap-3 rounded-3xl border border-white/10 bg-[#151C16] p-5">
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-lime-400/30 bg-[#0C100D]">
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="h-12 w-12 rounded-full bg-lime-400 shadow-[0_0_35px_rgba(163,230,53,0.4)]"
                />
              </div>
              <p className="text-xs font-bold text-white">Scale</p>
              <p className="text-[11px] text-[#829087]">1.0 → 1.15</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {["Repeat: Infinity", "Ease: Linear", "Continuous Motion"].map(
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
        </main>

        <footer className="flex shrink-0 items-center justify-between border-t border-white/10 py-3">
          <button
            onClick={() => navigate("/")}
            className="rounded-xl border border-white/10 px-4 py-2.5 text-xs text-[#9CA99E] transition hover:border-lime-400/40 hover:text-lime-300"
          >
            ← Back to Home
          </button>

          <span className="text-[11px] text-[#829087]">
            Always In Motion <span className="text-lime-400">∞</span>
          </span>
        </footer>
      </div>
    </div>
  );
};

export default InfiniteLoop;