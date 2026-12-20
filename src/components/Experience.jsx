
import { motion } from "framer-motion";
import { Briefcase, ExternalLink } from "lucide-react";


const experiences = [
  {
    company: "VyorAI",
    role: "Software Development Intern",
    duration: "Oct 2026 — Present",
    category: "Software Development",
    points: [
      "Developed full-stack modules for role-based management applications using Django REST Framework, PostgreSQL, and React.",
      "Designed REST APIs secured with JWT authentication and role-based access control (RBAC).",
      "Prevented duplicate bookings and over-enrollment using database transactions, row-level locking, and uniqueness constraints.",
      "Wrote automated tests for backend workflows to verify permissions and business rules.",
    ],
    technologies: [
      "Python",
      "Django REST Framework",
      "PostgreSQL",
      "React.js",
      "JWT",
    ],
  },
  {
    company: "GoldSuree",
    role: "Freelance Web Developer",
    duration: "Oct 2026 — Present",
    category: "Freelance Development",
    website: "https://www.goldsuree.in/",
    points: [
      "Developed and delivered a complete business website using React.js, Vite, and Tailwind CSS based on client requirements.",
      "Implemented responsive interfaces and optimized the website for desktop and mobile devices.",
      "Continue maintaining and improving the live business website.",
    ],
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
    ],
  },
];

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
            <span className="text-zinc-600">worked.</span>
          </h2>
        </div>

        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.company}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative border-l border-white/10 pl-8"
            >
              <div className="absolute -left-[6px] top-1 h-3 w-3 rounded-full bg-violet-500 shadow-[0_0_20px_#8b5cf6]" />

              <div className="border border-white/10 bg-black/30 p-7 transition duration-300 hover:border-violet-500/30">
                <div className="flex flex-col justify-between gap-5 sm:flex-row">
                  <div>
                    <p className="text-sm text-violet-400">
                      {experience.company}
                    </p>

                    <h3 className="mt-1 text-2xl font-semibold">
                      {experience.role}
                    </h3>
                  </div>

                  <span className="text-xs text-zinc-600">
                    {experience.duration}
                  </span>
                </div>

                <ul className="mt-8 space-y-4 text-sm leading-7 text-zinc-500">
                  {experience.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-3 h-1 w-1 shrink-0 rounded-full bg-violet-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {experience.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/10 px-3 py-1.5 text-[10px] text-zinc-500"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-zinc-600">
                    <Briefcase size={15} />
                    {experience.category}
                  </div>

                  {experience.website && (
                    <a
                      href={experience.website}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-xs text-violet-400 transition hover:text-violet-300"
                    >
                      Visit Website
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
