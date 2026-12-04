import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router-dom";

const PageTransition = () => {
  const navigate = useNavigate();
  const [showPage, setShowPage] = useState(true);

  const handleTransition = () => {
    setShowPage(false);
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
          <span className="text-xs text-[#9CA99E]">18 / PAGE TRANSITION</span>
        </header>

        <main className="flex flex-1 items-center justify-center py-8 text-center">
          <AnimatePresence mode="wait" onExitComplete={() => navigate("/")}>
            {showPage && (
              <motion.div
                key="transition-page"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, y: -40 }}
                transition={{
                  duration: 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full max-w-3xl"
              >
                <p className="mb-3 text-[11px] font-bold tracking-[0.22em] text-lime-400">
                  ANIMATION SERIES / 18
                </p>

                <h1 className="text-4xl font-black sm:text-5xl lg:text-6xl">
                  Page <span className="text-lime-400">Transition.</span>
                </h1>

                <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#9CA99E]">
                  Experience smooth transitions between pages with Motion for
                  React.
                </p>

                <div className="mx-auto mt-10 flex min-h-[190px] max-w-md flex-col items-center justify-center rounded-3xl border border-white/10 bg-[#151C16] p-6">
                  <motion.div
                    animate={{
                      scale: [1, 1.08, 1],
                      rotate: [0, 5, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex h-20 w-20 items-center justify-center rounded-2xl border border-lime-400/30 bg-lime-400/10 text-4xl text-lime-400"
                  >
                    ✦
                  </motion.div>

                  <p className="mt-4 text-sm font-bold text-white">
                    Smooth Page Movement
                  </p>
                  <p className="mt-1 text-xs text-[#829087]">
                    Enter → Animate → Exit
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap justify-center gap-2">
                  {[
                    "AnimatePresence",
                    "Exit Animation",
                    "Scale",
                    "Opacity",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-lime-400/20 bg-lime-400/5 px-3 py-1.5 text-[11px] text-lime-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <motion.button
                  onClick={handleTransition}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-8 rounded-xl bg-lime-400 px-6 py-3 text-sm font-bold text-[#0C100D] transition hover:bg-lime-300"
                >
                  Explore Home Page →
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <footer className="flex shrink-0 items-center justify-between border-t border-white/10 py-3">
          <button
            onClick={() => navigate("/")}
            className="rounded-xl border border-white/10 px-4 py-2.5 text-xs text-[#9CA99E] transition hover:border-lime-400/40 hover:text-lime-300"
          >
            ← Back to Home
          </button>

          <span className="text-[11px] text-[#829087]">
            Smooth Transitions <span className="text-lime-400">✦</span>
          </span>
        </footer>
      </div>
    </div>
  );
};

export default PageTransition;
