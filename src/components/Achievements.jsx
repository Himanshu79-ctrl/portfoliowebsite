import { motion } from "framer-motion";
import {
  Trophy,
  Code2,
  Users,
  Award,
} from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "500+ DSA Problems",
    description:
      "Solved 500+ problems on LeetCode with a maximum rating of 1670.",
  },

  {
    icon: Users,
    title: "GDG REC Sonbhadra",
    description:
      "Core Team Member contributing to the developer community and technical events.",
  },

  {
    icon: Trophy,
    title: "Hackathon Finalist",
    description:
      "Selected as a finalist in 3 national-level hackathons and attended on-site final rounds.",
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="border-t border-white/5 bg-[#080808] py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16">
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-violet-400">
            06 / ACHIEVEMENTS
          </p>

          <h2 className="text-4xl font-bold sm:text-6xl">
            Beyond the{" "}
            <span className="text-zinc-600">
              code.
            </span>
          </h2>
        </div>

        <div className="space-y-3">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;

            return (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-5 border border-white/10 bg-black/20 p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-violet-500/20 text-violet-400">
                  <Icon size={21} />
                </div>

                <div>
                  <h3 className="font-semibold">
                    {achievement.title}
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-zinc-600">
                    {achievement.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Certification */}
        <div className="mt-5 flex gap-5 border border-white/10 p-6">
          <div className="text-violet-400">
            <Award />
          </div>

          <div>
            <p className="text-xs text-zinc-700">
              CERTIFICATION
            </p>

            <h3 className="mt-1 text-sm font-semibold">
              Postman API Fundamentals Student Expert
            </h3>

            <p className="mt-1 text-xs text-violet-400">
              Postman
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}