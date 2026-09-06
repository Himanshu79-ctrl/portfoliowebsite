import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/5 py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[130px]" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Section Label */}
          <p className="mb-5 text-xs font-bold tracking-[0.2em] text-violet-400">
            07 / CONTACT
          </p>

          {/* Heading */}
          <h2 className="text-5xl font-bold tracking-tight sm:text-7xl">
            Let's build
            <br />
            something{" "}
            <span className="text-violet-500">
              great.
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-zinc-600">
            I'm open to internship opportunities,
            collaborations, interesting projects and
            conversations about technology.
          </p>

          {/* Contact Details */}
          <div className="mt-8 flex flex-col items-center justify-center gap-4 text-sm text-zinc-500 sm:flex-row sm:gap-8">

            {/* Email */}
            <a
              href="mailto:709himanshu@gmail.com"
              className="flex items-center gap-2 transition hover:text-white"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-xs">
                @
              </span>

              709himanshu@gmail.com
            </a>

            {/* Location */}
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-xs">
                ●
              </span>

              Hamirpur, Uttar Pradesh
            </div>
          </div>

          {/* Say Hello Button */}
          <a
            href="mailto:709himanshu@gmail.com"
            className="mx-auto mt-8 inline-flex items-center gap-2 bg-white px-6 py-3 text-sm font-semibold text-black transition hover:-translate-y-1 hover:bg-zinc-200"
          >
            Say Hello
            <span className="text-lg">
              ↗
            </span>
          </a>

          {/* Social Links */}
          <div className="mt-10 flex justify-center gap-6 text-zinc-600">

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
      </div>
    </section>
  );
}