import React from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const TextReveal = () => {
  const navigate = useNavigate();

  const text = "CREATE SOMETHING AMAZING";
  const words = text.split(" ");

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0C100D] px-4 py-4 text-white lg:h-screen lg:min-h-0">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-80 w-80 rounded-full bg-lime-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-80 w-80 rounded-full bg-emerald-400/10 blur-[100px]" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center justify-center text-center">
        <div className="mb-10 flex w-full items-center justify-between lg:absolute lg:bottom-full lg:mb-0 lg:pb-8">
          <h2 className="text-lg font-black tracking-tight">
            Motion<span className="text-lime-400">Lab.</span>
          </h2>

          <button
            onClick={() => navigate("/")}
            className="rounded-xl border border-lime-400/30 px-3 py-2 text-xs text-lime-300 transition hover:bg-lime-400/10"
          >
            ← Back to Home
          </button>
        </div>

        <p className="mb-6 text-[11px] font-semibold tracking-[0.3em] text-lime-400 sm:text-xs">
          ANIMATION SERIES 15
        </p>

        <div className="flex flex-wrap justify-center gap-x-3 gap-y-2 sm:gap-x-4">
          {words.map((word, index) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 50, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.8,
                delay: index * 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-4xl font-bold sm:text-6xl lg:text-7xl"
            >
              {word === "AMAZING" ? (
                <span className="text-lime-400">{word}</span>
              ) : (
                word
              )}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mx-auto mt-6 max-w-lg text-xs leading-6 text-[#9CA99E] sm:text-sm"
        >
          Text Reveal animation brings typography to life with smooth movement,
          blur and staggered timing.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mx-auto mt-7 h-1 w-32 rounded-full bg-lime-400 sm:w-40"
        />

        <p className="mt-5 text-[10px] tracking-widest text-[#829087]">
          WORD BY WORD · SMOOTH REVEAL
        </p>
      </div>
    </div>
  );
};

export default TextReveal;
