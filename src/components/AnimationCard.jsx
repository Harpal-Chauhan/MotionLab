import React from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

const previewAnimations = {
  "Fade In": {
    initial: { opacity: 0.1 },
    animate: { opacity: 1 },
  },
  "Slide Up": {
    initial: { y: 25 },
    animate: { y: -15 },
  },
  "Zoom In": {
    initial: { scale: 0.5 },
    animate: { scale: 1.2 },
  },
  Rotate: {
    initial: { rotate: 0 },
    animate: { rotate: 360 },
  },
  Bounce: {
    initial: { y: 0 },
    animate: { y: -25 },
  },
  "Slide Left": {
    initial: { x: 25 },
    animate: { x: -25 },
  },
  "Slide Right": {
    initial: { x: -25 },
    animate: { x: 25 },
  },
  Stagger: {
    initial: { scale: 0.5 },
    animate: { scale: 1 },
  },
  Flip: {
    initial: { rotateY: 0 },
    animate: { rotateY: 180 },
  },
  Scale: {
    initial: { scale: 0.5 },
    animate: { scale: 1.3 },
  },
  Drag: {
    initial: { x: -20 },
    animate: { x: 20 },
  },
  Hover: {
    initial: { scale: 1 },
    animate: { scale: 1.2 },
  },
  "Scroll Reveal": {
    initial: { opacity: 0.1, y: 20 },
    animate: { opacity: 1, y: -10 },
  },
  "Scroll Parallax": {
    initial: { y: -15 },
    animate: { y: 15 },
  },
  "Text Reveal": {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: -5 },
  },
  "Infinite Loop": {
    initial: { rotate: 0, scale: 0.8 },
    animate: { rotate: 360, scale: 1.2 },
  },
  "Magnetic Button": {
    initial: { x: -10, y: 10 },
    animate: { x: 10, y: -10 },
  },
  "Page Transition": {
    initial: { opacity: 0, scale: 0.5 },
    animate: { opacity: 1, scale: 1 },
  },
};

const AnimationCard = ({ title, description, category, path, number }) => {
  const navigate = useNavigate();

  const preview = previewAnimations[title] || {
    initial: { scale: 0.8 },
    animate: { scale: 1 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="group rounded-2xl border border-lime-400/15 bg-[#151C16] p-5 transition-all duration-300 hover:border-lime-400/40 hover:shadow-xl hover:shadow-lime-400/5"
    >
      <div className="mb-6 flex items-center justify-between">
        <span className="text-sm font-semibold text-lime-400">{number}</span>

        <span className="rounded-full border border-lime-400/20 px-3 py-1 text-xs text-[#9CA99E]">
          {category}
        </span>
      </div>

      {/* Live Animation Preview */}
      <div className="mb-6 flex h-32 items-center justify-center overflow-hidden rounded-xl border border-lime-400/10 bg-[#0C100D]">
        <motion.div
          initial={preview.initial}
          animate={preview.animate}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
          className="h-14 w-14 rounded-2xl border border-lime-300/40 bg-lime-400 shadow-lg shadow-lime-400/20"
        />
      </div>

      <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-lime-400">
        {title}
      </h3>

      <p className="mt-3 min-h-12 text-sm leading-6 text-[#9CA99E]">
        {description}
      </p>

      <button
        onClick={() => navigate(path)}
        className="mt-6 flex w-full items-center justify-between rounded-xl border border-lime-400/20 px-4 py-3 text-sm font-semibold text-lime-300 transition-all duration-300 hover:border-lime-400 hover:bg-lime-400 hover:text-[#0C100D] active:scale-[0.98]"
      >
        Explore Animation
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </button>
    </motion.div>
  );
};

export default AnimationCard;
