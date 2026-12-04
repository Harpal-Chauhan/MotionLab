import React from "react";

const AnimationControls = ({
  duration,
  setDuration,
  delay,
  setDelay,
  repeat,
  setRepeat,
  onReplay,
}) => {
  return (
    <div className="rounded-2xl border border-lime-400/15 bg-[#151C16] p-5 sm:p-6">
      {/* Header */}
      <div className="mb-7">
        <h2 className="text-xl font-bold text-white">Animation Controls</h2>
        <p className="mt-2 text-sm text-[#9CA99E]">
          Customize your animation settings.
        </p>
      </div>

      {/* Duration */}
      <div className="mb-7">
        <div className="mb-3 flex items-center justify-between">
          <label
            htmlFor="animation-duration"
            className="text-sm font-medium text-[#B0BDB2]"
          >
            Duration
          </label>

          <span className="text-sm font-semibold tabular-nums text-lime-400">
            {Number(duration).toFixed(1)}s
          </span>
        </div>

        <input
          id="animation-duration"
          type="range"
          min="0.2"
          max="3"
          step="0.1"
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#344238] accent-lime-400"
        />

        <div className="mt-2 flex justify-between text-[11px] text-[#829087]">
          <span>0.2s</span>
          <span>3.0s</span>
        </div>
      </div>

      {/* Delay */}
      <div className="mb-7">
        <div className="mb-3 flex items-center justify-between">
          <label
            htmlFor="animation-delay"
            className="text-sm font-medium text-[#B0BDB2]"
          >
            Delay
          </label>

          <span className="text-sm font-semibold tabular-nums text-lime-400">
            {Number(delay).toFixed(1)}s
          </span>
        </div>

        <input
          id="animation-delay"
          type="range"
          min="0"
          max="2"
          step="0.1"
          value={delay}
          onChange={(e) => setDelay(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#344238] accent-lime-400"
        />

        <div className="mt-2 flex justify-between text-[11px] text-[#829087]">
          <span>0.0s</span>
          <span>2.0s</span>
        </div>
      </div>

      {/* Repeat */}
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-white">Infinite Repeat</p>

          <p className="mt-1 text-xs leading-5 text-[#829087]">
            Keep animation running continuously
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={repeat}
          aria-label="Infinite Repeat"
          onClick={() => setRepeat(!repeat)}
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${
            repeat ? "bg-lime-400" : "bg-[#344238]"
          }`}
        >
          <span
            className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all duration-300 ${
              repeat ? "left-6" : "left-1"
            }`}
          />
        </button>
      </div>

      {/* Replay */}
      <button
        type="button"
        onClick={onReplay}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-lime-400 px-5 py-3 text-sm font-bold text-[#0C100D] transition-all duration-300 hover:bg-lime-300 active:scale-[0.98]"
      >
        <span className="text-l g">↻</span>
        Replay Animation
      </button>
    </div>
  );
};

export default AnimationControls;
