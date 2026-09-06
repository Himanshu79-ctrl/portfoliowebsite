import { motion } from "framer-motion";

const skills = [
  {
    number: "01",
    title: "Languages",
    items: ["Java", "Python", "JavaScript"],
  },

  {
    number: "02",
    title: "Frameworks & Technologies",
    items: [
      "Django",
      "React.js",
      "DRF",
      "Framer Motion",
      "HTML5",
      "CSS3",
      "TailwindCSS",
    ],
  },

  {
    number: "03",
    title: "AI / ML",
    items: [
      "NLP",
      "LLMs",
      "Generative AI",
      "LangChain",
      "LangGraph",
      "RAG",
      "Hugging Face",
    ],
  },

  {
    number: "04",
    title: "Tools & Platforms",
    items: [
      "VS Code",
      "IntelliJ",
      "Git",
      "GitHub",
      "Docker",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-white/5 bg-[#080808] py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16">
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-violet-400">
            04 / SKILLS
          </p>

          <h2 className="text-4xl font-bold sm:text-6xl">
            My technical{" "}
            <span className="text-zinc-600">
              toolkit.
            </span>
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="relative border border-white/10 p-7"
            >
              <span className="absolute right-6 top-5 text-xs text-zinc-800">
                {skill.number}
              </span>

              <h3 className="mb-6 text-xl font-semibold">
                {skill.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="border border-white/10 px-3 py-2 text-xs text-zinc-500 transition hover:border-violet-500/30 hover:text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}