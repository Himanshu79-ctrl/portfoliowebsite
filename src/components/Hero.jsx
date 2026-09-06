import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-20"
    >
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-violet-600/10 blur-[130px]" />

        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_.9fr]">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Availability */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_12px_#4ade80]" />
            Available for opportunities
          </div>

          {/* Greeting */}
          <p className="mb-2 text-xl text-zinc-500">
            Hi, I'm
          </p>

          {/* Name */}
          <h1 className="text-7xl font-black tracking-[-0.07em] sm:text-8xl lg:text-[110px]">
            Himanshu<span className="text-violet-500">.</span>
          </h1>

          {/* Role */}
          <h2 className="mt-7 text-2xl font-semibold leading-tight text-zinc-300 sm:text-3xl">
            Full-Stack Developer &{" "}
            <span className="text-violet-400">
              AI Enthusiast
            </span>
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-8 text-zinc-500">
            I build scalable web applications, real-time systems and
            AI-powered products using React, Django, LangChain, LangGraph
            and modern LLM technologies.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="flex items-center gap-2 bg-white px-6 py-3 text-sm font-semibold text-black transition hover:-translate-y-1"
            >
              View My Work
              <span className="text-lg">↗</span>
            </a>

            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 border border-white/15 px-6 py-3 text-sm text-zinc-300 transition hover:border-white hover:text-white"
            >
              Resume
              <span>↓</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-9 flex items-center gap-6 text-zinc-500">

            {/* GitHub */}
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-sm font-bold transition hover:text-white"
            >
              GH
            </a>

            {/* LeetCode */}
            <a
              href="https://leetcode.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LeetCode"
              className="text-sm font-bold transition hover:text-white"
            >
              LC
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-sm font-bold transition hover:text-white"
            >
              IN
            </a>

            {/* Email */}
            <a
              href="mailto:709himanshu@gmail.com"
              aria-label="Email"
              className="text-sm font-bold transition hover:text-white"
            >
              @
            </a>
          </div>
        </motion.div>

        {/* Code Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="hidden lg:block"
        >
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#090909] shadow-2xl shadow-violet-950/20">

            {/* Code Header */}
            <div className="flex h-12 items-center gap-2 border-b border-white/5 px-5">
              <span className="h-3 w-3 rounded-full bg-zinc-700" />
              <span className="h-3 w-3 rounded-full bg-zinc-700" />
              <span className="h-3 w-3 rounded-full bg-zinc-700" />

              <span className="ml-4 text-xs text-zinc-600">
                developer.js
              </span>
            </div>

            {/* Code */}
            <div className="p-8 font-mono text-sm leading-8">

              <p>
                <span className="text-purple-400">
                  const
                </span>{" "}
                <span className="text-blue-400">
                  developer
                </span>{" "}
                = {"{"}
              </p>

              <p className="pl-6">
                <span className="text-green-400">
                  name
                </span>
                :{" "}
                <span className="text-yellow-400">
                  "Himanshu"
                </span>
                ,
              </p>

              <p className="pl-6">
                <span className="text-green-400">
                  education
                </span>
                :{" "}
                <span className="text-yellow-400">
                  "B.Tech CSE"
                </span>
                ,
              </p>

              <p className="pl-6">
                <span className="text-green-400">
                  cgpa
                </span>
                :{" "}
                <span className="text-yellow-400">
                  7.78
                </span>
                ,
              </p>

              <p className="pl-6">
                <span className="text-green-400">
                  interests
                </span>
                : [
              </p>

              <p className="pl-12 text-yellow-400">
                "AI",
              </p>

              <p className="pl-12 text-yellow-400">
                "Web Development",
              </p>

              <p className="pl-12 text-yellow-400">
                "Problem Solving"
              </p>

              <p className="pl-6">
                ],
              </p>

              <p>
                {"}"}
              </p>

              <p className="mt-6 text-zinc-600">
                <span className="text-violet-400">
                  &gt;
                </span>{" "}
                Building the future...
                <span className="ml-1 inline-block h-4 w-1 animate-pulse bg-violet-500" />
              </p>

            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-widest text-zinc-700 md:flex">
        <span className="h-8 w-px bg-zinc-700" />
        Scroll
      </div>
    </section>
  );
}