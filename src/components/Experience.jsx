import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-white/5 bg-[#080808] py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16">
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-violet-400">
            02 / EXPERIENCE
          </p>

          <h2 className="text-4xl font-bold sm:text-6xl">
            Where I've{" "}
            <span className="text-zinc-600">
              worked.
            </span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative border-l border-white/10 pl-8"
        >
          <div className="absolute -left-[6px] top-1 h-3 w-3 rounded-full bg-violet-500 shadow-[0_0_20px_#8b5cf6]" />

          <div className="border border-white/10 bg-black/30 p-7">
            <div className="flex flex-col justify-between gap-5 sm:flex-row">
              <div>
                <p className="text-sm text-violet-400">
                  Oasis Infobyte
                </p>

                <h3 className="mt-1 text-2xl font-semibold">
                  Frontend Developer Intern
                </h3>
              </div>

              <span className="text-xs text-zinc-600">
                May 2024 — June 2024
              </span>
            </div>

            <ul className="mt-8 space-y-4 text-sm leading-7 text-zinc-500">
              <li>
                Developed a Temperature Converter Web
                Application using HTML, CSS and JavaScript.
              </li>

              <li>
                Designed and built a Personal Portfolio
                Website to showcase projects and skills.
              </li>

              <li>
                Gained hands-on experience in responsive web
                design and UI/UX best practices.
              </li>

              <li>
                Created responsive front-end interfaces using
                HTML, CSS and JavaScript.
              </li>
            </ul>

            <div className="mt-8 flex items-center gap-2 text-xs text-zinc-600">
              <Briefcase size={15} />
              Frontend Development
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}