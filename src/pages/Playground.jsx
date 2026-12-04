import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import AnimationPreview from "../components/AnimationPreview";
import AnimationControls from "../components/AnimtionControls";

const animations = [
  "Fade In",
  "Slide Up",
  "Zoom In",
  "Rotate",
  "Bounce",
  "Slide Left",
  "Slide Right",
  "Flip",
  "Scale",
  "Infinite Loop",
];

const animationConfigs = {
  "Fade In": {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
  },
  "Slide Up": {
    initial: { opacity: 0, y: 80 },
    animate: { opacity: 1, y: 0 },
  },
  "Zoom In": {
    initial: { opacity: 0, scale: 0.2 },
    animate: { opacity: 1, scale: 1 },
  },
  Rotate: {
    initial: { rotate: 0 },
    animate: { rotate: 360 },
  },
  Bounce: {
    initial: { y: 0 },
    animate: { y: [0, -60, 0] },
  },
  "Slide Left": {
    initial: { opacity: 0, x: 100 },
    animate: { opacity: 1, x: 0 },
  },
  "Slide Right": {
    initial: { opacity: 0, x: -100 },
    animate: { opacity: 1, x: 0 },
  },
  Flip: {
    initial: { rotateY: 180 },
    animate: { rotateY: 0 },
  },
  Scale: {
    initial: { scale: 0.1 },
    animate: { scale: 1 },
  },
  "Infinite Loop": {
    initial: { rotate: 0 },
    animate: { rotate: 360 },
  },
};

const Playground = () => {
  const navigate = useNavigate();

  const [animation, setAnimation] = useState("Fade In");
  const [duration, setDuration] = useState(1);
  const [delay, setDelay] = useState(0);
  const [repeat, setRepeat] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [copied, setCopied] = useState(false);

  const selectedConfig = animationConfigs[animation];

  const isInfinite = repeat || animation === "Infinite Loop";

  const isRotation = animation === "Rotate" || animation === "Infinite Loop";

  const generatedCode = `import { motion } from "motion/react";

<motion.div
  initial={${JSON.stringify(selectedConfig.initial)}}
  animate={${JSON.stringify(selectedConfig.animate)}}
  transition={{
    duration: ${duration},
    delay: ${delay},
    repeat: ${isInfinite ? "Infinity" : "0"},
    ease: "${isRotation ? "linear" : "easeInOut"}",
  }}
/>`;

  const handleReplay = () => {
    setReplayKey((prev) => prev + 1);
  };

  const handleAnimationChange = (item) => {
    setAnimation(item);
    setCopied(false);
    handleReplay();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Unable to copy code:", error);
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0C100D] px-4 py-6 text-white sm:px-6 sm:py-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">
              Motion<span className="text-lime-400">Lab</span>
            </h1>

            <p className="mt-1 text-sm text-[#9CA99E]">
              Interactive Animation Playground
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="rounded-xl border border-lime-400/30 px-4 py-2.5 text-xs font-semibold text-lime-300 transition-all duration-300 hover:bg-lime-400/10 sm:text-sm"
          >
            ← Back to Home
          </button>
        </header>

        {/* Page Title */}
        <div className="mb-9">
          <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-lime-400 sm:text-sm">
            CREATIVE PLAYGROUND
          </p>

          <h2 className="text-3xl font-bold sm:text-4xl">
            Experiment With <span className="text-lime-400">Motion</span>
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[#9CA99E]">
            Choose an animation, customize its settings and explore the
            possibilities of Motion for React.
          </p>
        </div>

        {/* Animation Selector */}
        <div className="mb-8">
          <label className="mb-4 block text-sm font-semibold text-[#B0BDB2]">
            Select Animation
          </label>

          <div className="flex flex-wrap gap-2">
            {animations.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleAnimationChange(item)}
                aria-pressed={animation === item}
                className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-all duration-300 sm:px-4 sm:text-sm ${
                  animation === item
                    ? "border-lime-400 bg-lime-400 text-[#0C100D]"
                    : "border-lime-400/20 bg-[#151C16] text-[#B0BDB2] hover:border-lime-400/50 hover:text-lime-300"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Playground Layout */}
        <div className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
          {/* Animation Preview */}
          <div>
            <AnimationPreview
              animation={animation}
              duration={duration}
              delay={delay}
              repeat={repeat}
              replayKey={replayKey}
            />
          </div>

          {/* Animation Controls */}
          <AnimationControls
            duration={duration}
            setDuration={setDuration}
            delay={delay}
            setDelay={setDelay}
            repeat={repeat}
            setRepeat={setRepeat}
            onReplay={handleReplay}
          />
        </div>

        {/* Generated Code */}
        <section className="mt-8 rounded-2xl border border-lime-400/15 bg-[#151C16] p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-xl font-bold text-white">
                Generated <span className="text-lime-400">Code</span>
              </h3>

              <p className="mt-1 text-sm text-[#9CA99E]">
                Your animation configuration in React.
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="rounded-xl bg-lime-400 px-4 py-2.5 text-xs font-bold text-[#0C100D] transition-all duration-300 hover:bg-lime-300 active:scale-95 sm:text-sm"
            >
              {copied ? "✓ Copied!" : "Copy Code"}
            </button>
          </div>

          <pre className="overflow-x-auto rounded-xl bg-[#0C100D] p-4 text-xs leading-7 text-lime-300 sm:p-5 sm:text-sm">
            <code>{generatedCode}</code>
          </pre>
        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-white/10 py-6 text-center">
          <p className="text-xs text-[#829087]">
            Built with React, Tailwind CSS & Motion for React
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Playground;
