import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section className="border-t border-white/5 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16">
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-violet-400">
            05 / EDUCATION
          </p>

          <h2 className="text-4xl font-bold sm:text-6xl">
            Academic{" "}
            <span className="text-zinc-600">
              background.
            </span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6 border border-white/10 bg-[#090909] p-7 sm:flex-row"
        >
          <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-violet-500/20 text-violet-400">
            <GraduationCap size={30} />
          </div>

          <div>
            <p className="text-xs text-violet-400">
              2023 — 2027
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              Rajkiya Engineering College, Sonbhadra
            </h3>

            <p className="mt-2 text-sm text-zinc-500">
              B.Tech — Computer Science and Engineering
            </p>

            <div className="mt-5 inline-flex gap-3 border border-white/10 px-3 py-2 text-xs text-zinc-500">
              CGPA
              <span className="font-bold text-white">
                7.78
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}