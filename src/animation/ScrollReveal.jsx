import React from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const ScrollReveal = () => {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Discover",
      description: "Explore new ideas with smooth animations.",
    },
    {
      title: "Create",
      description: "Bring your creative ideas into motion.",
    },
    {
      title: "Experience",
      description: "Enjoy beautiful interactive experiences.",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0C100D] px-4 py-4 text-white">
      <div className="mx-auto max-w-5xl">
        <button
          onClick={() => navigate("/")}
          className="rounded-xl border border-lime-400/30 px-4 py-2 text-xs text-lime-300 transition hover:bg-lime-400/10"
        >
          ← Back to Home
        </button>

        <div className="my-8 text-center sm:my-10">
          <p className="mb-3 text-[11px] font-semibold tracking-[0.3em] text-lime-400 sm:text-xs">
            ANIMATION SERIES 13
          </p>

          <h1 className="text-4xl font-bold sm:text-5xl">
            Scroll <span className="text-lime-400">Reveal</span>
          </h1>

          <p className="mx-auto mt-3 max-w-md text-xs leading-6 text-[#9CA99E] sm:text-sm">
            Scroll down and watch the elements smoothly appear on the screen.
          </p>
        </div>

        <div className="mx-auto max-w-3xl space-y-5 sm:space-y-6">
          {cards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className="rounded-2xl border border-lime-400/20 bg-[#151C16] p-6 sm:p-7"
            >
              <p className="mb-2 text-xs font-medium text-lime-400">
                0{index + 1}
              </p>

              <h2 className="text-xl font-bold sm:text-2xl">{card.title}</h2>

              <p className="mt-2 text-xs leading-6 text-[#9CA99E] sm:text-sm">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="py-8 text-center">
          <button
            onClick={() => navigate("/")}
            className="rounded-xl bg-lime-400 px-5 py-2.5 text-xs font-semibold text-[#0C100D] transition hover:bg-lime-300"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScrollReveal;
