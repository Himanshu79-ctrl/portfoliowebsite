import { motion } from "framer-motion";
import {
  Trophy,
  Code2,
  BrainCircuit,
  Terminal,
} from "lucide-react";

const stats = [
  {
    value: "600+",
    label: "DSA Problems",
    icon: Trophy,
  },
  {
    value: "1734",
    label: "LeetCode Rating",
    icon: Code2,
  },
  {
    value: "3+",
    label: "AI Projects",
    icon: BrainCircuit,
  },
  {
    value: "3",
    label: "Hackathon Finals",
    icon: Terminal,
  },
];

export default function About() {
  return (
    <section id="about" className="border-t border-white/5 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16">
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-violet-400">
            01 / ABOUT
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Turning ideas into{" "}
            <span className="text-zinc-600">
              real products.
            </span>
          </h2>
        </div>

        <div className="grid gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-5 text-base leading-8 text-zinc-500"
          >
            <p>
              I'm a Computer Science and Engineering student
              at Rajkiya Engineering College, Sonbhadra, with
              a strong interest in software engineering,
              artificial intelligence and modern web
              technologies.
            </p>

            <p>
              I enjoy building systems that combine powerful
              backend architectures with intuitive frontend
              experiences. Currently, I'm focusing on
              Generative AI, LLM applications, RAG and
              agentic AI systems.
            </p>

            <p>
              I also regularly practice DSA and participate in
              hackathons to improve my problem-solving and
              engineering skills.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-3">
            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.08,
                  }}
                  className="flex min-h-40 flex-col justify-between border border-white/10 bg-white/[0.015] p-6 transition hover:-translate-y-1 hover:border-violet-500/30"
                >
                  <Icon
                    size={22}
                    className="text-violet-400"
                  />

                  <div>
                    <div className="text-3xl font-bold">
                      {stat.value}
                    </div>

                    <div className="mt-1 text-xs text-zinc-600">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
