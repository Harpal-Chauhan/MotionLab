import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import AnimationCard from "../components/AnimationCard";
import logo from "../assets/motionlab-logo.webp"

const animations = [
  {
    title: "Fade In",
    description: "Elements smoothly appear with an opacity transition.",
    category: "Basic",
    path: "/animations/fade-in",
  },
  {
    title: "Slide Up",
    description: "Elements enter the screen with upward movement.",
    category: "Basic",
    path: "/animations/slide-up",
  },
  {
    title: "Zoom In",
    description: "Create smooth zoom effects using scale transitions.",
    category: "Basic",
    path: "/animations/zoom-in",
  },
  {
    title: "Rotate",
    description: "Rotate elements smoothly around their center.",
    category: "Basic",
    path: "/animations/rotate",
  },
  {
    title: "Bounce",
    description: "Create playful bouncing movement effects.",
    category: "Basic",
    path: "/animations/bounce",
  },
  {
    title: "Slide Left",
    description: "Move elements smoothly from right to left.",
    category: "Basic",
    path: "/animations/slide-left",
  },
  {
    title: "Slide Right",
    description: "Move elements smoothly from left to right.",
    category: "Basic",
    path: "/animations/slide-right",
  },
  {
    title: "Stagger",
    description: "Animate multiple elements one after another.",
    category: "Basic",
    path: "/animations/stagger",
  },
  {
    title: "Flip",
    description: "Create interactive 3D flipping effects.",
    category: "Advanced",
    path: "/animations/flip",
  },
  {
    title: "Scale",
    description: "Animate elements using smooth scaling effects.",
    category: "Basic",
    path: "/animations/scale",
  },
  {
    title: "Drag",
    description: "Move elements freely using drag interactions.",
    category: "Interactive",
    path: "/animations/drag",
  },
  {
    title: "Hover",
    description: "Create beautiful animations on hover interactions.",
    category: "Interactive",
    path: "/animations/hover",
  },
  {
    title: "Scroll Reveal",
    description: "Reveal elements when they enter the viewport.",
    category: "Scroll",
    path: "/animations/scroll-reveal",
  },
  {
    title: "Scroll Parallax",
    description: "Create depth using different scrolling speeds.",
    category: "Scroll",
    path: "/animations/scroll-parallax",
  },
  {
    title: "Text Reveal",
    description: "Reveal words with smooth staggered animations.",
    category: "Advanced",
    path: "/animations/text-reveal",
  },
  {
    title: "Infinite Loop",
    description: "Create continuously repeating animations.",
    category: "Advanced",
    path: "/animations/infinite-loop",
  },
  {
    title: "Magnetic Button",
    description: "Make buttons follow the movement of your cursor.",
    category: "Interactive",
    path: "/animations/magnetic-button",
  },
  {
    title: "Page Transition",
    description: "Explore smooth transitions between pages.",
    category: "Advanced",
    path: "/animations/page-transition",
  },
];

const categories = ["All", "Basic", "Advanced", "Interactive", "Scroll"];

const Home = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredAnimations = useMemo(() => {
    return animations.filter((animation) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        animation.title.toLowerCase().includes(searchText) ||
        animation.description.toLowerCase().includes(searchText);

      const matchesCategory =
        activeCategory === "All" || animation.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0C100D] px-5 text-white sm:px-6">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-lime-400/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-emerald-400/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Navbar */}
        <nav className="flex items-center justify-between border-b border-white/10 py-5 sm:py-6">
          <Link to="/" className="flex items-center gap-2">
            <img
              src={logo}
              alt="MotionLab Logo"
              className="h-12 w-20 object-contain"
            />
            <span className="text-xl font-bold tracking-tight sm:text-2xl">
              Motion<span className="text-lime-400">Lab.</span>
            </span>
          </Link>

          <Link
            to="/playground"
            className="rounded-full border border-lime-400/30 bg-lime-400/5 px-4 py-2.5 text-xs font-semibold text-lime-300 transition-all duration-300 hover:border-lime-400/60 hover:bg-lime-400/15 sm:px-5 sm:text-sm"
          >
            Open Playground →
          </Link>
        </nav>

        {/* Hero Section */}
        <main className="flex flex-col items-center py-20 text-center sm:py-24 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/5 px-4 py-2 text-[10px] font-semibold tracking-[0.15em] text-lime-300 sm:px-5 sm:text-xs sm:tracking-wide">
              <span className="h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_10px_rgba(163,230,53,0.8)]" />
              EXPLORE THE WORLD OF ANIMATION
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl">
              Bring Your Ideas
              <br />
              <span className="text-lime-400">Into Motion.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#9CA99E] sm:text-base sm:leading-8 md:text-lg">
              Learn, explore and experiment with beautiful animations. Build
              smoother and more interactive experiences with React.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#animations"
                className="rounded-xl bg-lime-400 px-6 py-3 text-sm font-bold text-[#0C100D] transition-all duration-300 hover:bg-lime-300 active:scale-95"
              >
                Explore Library ↓
              </a>

              <Link
                to="/playground"
                className="rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-lime-400/40 hover:bg-lime-400/5"
              >
                Try Playground
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-center">
              <div>
                <p className="text-2xl font-bold text-lime-400">18+</p>
                <p className="mt-1 text-xs text-[#829087]">Animations</p>
              </div>

              <div className="h-9 w-px bg-white/10" />

              <div>
                <p className="text-2xl font-bold text-lime-400">05</p>
                <p className="mt-1 text-xs text-[#829087]">Categories</p>
              </div>

              <div className="h-9 w-px bg-white/10" />

              <div>
                <p className="text-2xl font-bold text-lime-400">01</p>
                <p className="mt-1 text-xs text-[#829087]">Playground</p>
              </div>
            </div>
          </motion.div>
        </main>

        {/* Animation Gallery */}
        <section id="animations" className="scroll-mt-8 pb-20">
          {/* Section Heading */}
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.3em] text-lime-400 sm:text-sm">
                ANIMATION LIBRARY
              </p>

              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                Explore Animations
              </h2>

              <p className="mt-2 text-sm text-[#9CA99E]">
                Find and explore your favourite animation.
              </p>
            </div>

            <span className="rounded-full border border-lime-400/20 bg-lime-400/5 px-4 py-2 text-sm font-medium text-lime-300">
              {filteredAnimations.length} / {animations.length} Animations
            </span>
          </div>

          {/* Search */}
          <div className="mb-6">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search animations..."
              aria-label="Search animations"
              className="w-full rounded-xl border border-lime-400/20 bg-[#151C16] px-5 py-4 text-sm text-white outline-none transition-all duration-300 placeholder:text-[#829087] focus:border-lime-400/60 focus:ring-2 focus:ring-lime-400/10"
            />
          </div>

          {/* Category Filters */}
          <div className="mb-9 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all duration-300 sm:px-5 sm:text-sm ${
                  activeCategory === category
                    ? "border-lime-400 bg-lime-400 text-[#0C100D]"
                    : "border-lime-400/20 bg-[#151C16] text-[#9CA99E] hover:border-lime-400/50 hover:text-lime-300"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Animation Cards */}
          <AnimatePresence mode="wait">
            {filteredAnimations.length > 0 ? (
              <motion.div
                key={`${activeCategory}-${search}`}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filteredAnimations.map((animation, index) => (
                  <AnimationCard
                    key={animation.path}
                    title={animation.title}
                    description={animation.description}
                    category={animation.category}
                    path={animation.path}
                    number={String(index + 1).padStart(2, "0")}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-2xl border border-lime-400/15 bg-[#151C16] px-5 py-16 text-center"
              >
                <p className="text-2xl font-bold text-white">
                  No animations found
                </p>

                <p className="mt-3 text-sm text-[#9CA99E]">
                  Try another search or select a different category.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 rounded-xl bg-lime-400 px-5 py-3 text-sm font-bold text-[#0C100D] transition hover:bg-lime-300 active:scale-95"
                >
                  Clear Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 py-7 text-center">
          <p className="text-xs leading-6 text-[#829087] sm:text-sm">
            Built with React, Tailwind CSS & Motion for React
          </p>

          <p className="mt-2 text-xs text-[#647168]">
            © {new Date().getFullYear()} MotionLab. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Home;
