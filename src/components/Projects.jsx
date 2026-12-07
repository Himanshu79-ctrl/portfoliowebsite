import { motion } from "framer-motion";

const projects = [
  {
    title: "LLM Cost Autopilot",
    subtitle: "Intelligent LLM Cost Optimization",
    description:
      "An intelligent LLM routing system that classifies prompt complexity and routes requests across multiple AI providers to balance response quality and inference costs.",
    date: "2026",
    icon: "AI",
    technologies: ["Python", "FastAPI", "Scikit-learn", "OpenAI", "Anthropic", "Groq"],
    github: "https://github.com/Himanshu79-ctrl/llm-cost-autopilot",
    live: "https://llm-cost-autopilot-iota.vercel.app/",
  },
  {
  title: "SecureAgent",
  subtitle: "Agentic AI Code Security Analyzer",
  description:
    "An AI-powered code security analyzer that uses Bandit, LangGraph, and Groq LLMs to detect potential Python vulnerabilities, retrieve relevant MITRE CWE security guidance through RAG, and validate vulnerability triage decisions using a bounded agentic workflow.",
  date: "2026",
  icon: "AI",
  technologies: [
    "Python",
    "Django",
    "Bandit",
    "LangGraph",
    "Groq LLM",
    "RAG",
    "ChromaDB",
    "MITRE CWE"
  ],
  github: "https://github.com/Himanshu79-ctrl/SecureAgent",
  live: "https://secureagent.vercel.app/",
},
  {
    title: "ResearchMind",
    subtitle: "Multi-Agent Research Assistant",
    description:
      "A 4-stage autonomous research pipeline that searches, scrapes, writes and critiques research reports using multiple AI agents.",
    date: "Aug 2026",
    icon: "AI",
    technologies: ["LangChain", "Groq", "Tavily", "Streamlit"],
    github: "https://github.com/",
    live: "https://multi-agent-research-assistant-asmqfe78h3imt4njyen6yh.streamlit.app/",
  },
  {
    title: "Nexora",
    subtitle: "AI Mock Interview Platform",
    description:
      "A real-time AI-powered mock interview platform with resume analysis, adaptive question generation, live transcripts and instant feedback.",
    date: "Ongoing",
    icon: "NX",
    technologies: [
      "React",
      "Django",
      "DRF",
      "Gemini AI",
      "WebSockets",
    ],
    github: "https://github.com/",
    live: "https://nexora-sandy-five-53.vercel.app/",
  },
  {
    title: "convoX",
    subtitle: "Real-Time Chat Application",
    description:
      "A real-time chat application with JWT authentication, WebSockets, Django Channels and Redis for concurrent chat rooms.",
    date: "Apr 2026",
    icon: "CX",
    technologies: ["React","Django","DRF","WebSockets","Redis",],
    github: "https://github.com/",
    live: "https://convox-1-0l8s.onrender.com/",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-white/5 py-28"
    >
      <div className="mx-auto max-w-6xl px-6">

        {/* Section Header */}
        <div className="mb-16">
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-violet-400">
            03 / PROJECTS
          </p>

          <h2 className="text-4xl font-bold sm:text-6xl">
            Things I've{" "}
            <span className="text-zinc-600">
              built.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-zinc-600">
            A selection of projects exploring full-stack
            development, real-time systems and artificial
            intelligence.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-4 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex min-h-[430px] flex-col border border-white/10 bg-[#080808] p-7 transition duration-300 hover:-translate-y-2 hover:border-violet-500/30"
            >

              {/* Top */}
              <div className="flex items-center justify-between">

                {/* Project Icon */}
                <div className="flex h-12 w-12 items-center justify-center border border-white/10 text-sm font-bold tracking-wider text-violet-400">
                  {project.icon}
                </div>

                {/* GitHub */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} GitHub`}
                  className="flex h-9 w-9 items-center justify-center border border-transparent text-xs font-bold text-zinc-600 transition hover:border-white/10 hover:text-white"
                >
                  GH
                </a>
              </div>

              {/* Date */}
              <p className="mt-8 text-[11px] text-zinc-600">
                {project.date}
              </p>

              {/* Title */}
              <h3 className="mt-3 text-2xl font-bold">
                {project.title}
              </h3>

              {/* Subtitle */}
              <h4 className="mt-1 text-sm text-violet-400">
                {project.subtitle}
              </h4>

              {/* Description */}
              <p className="mt-5 text-sm leading-7 text-zinc-600">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mt-auto flex flex-wrap gap-2 pt-7">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/10 px-2 py-1 text-[10px] text-zinc-600 transition hover:border-violet-500/30 hover:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              
              {/* Project Links */}
              <div className="mt-6 flex flex-wrap items-center gap-37">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-xs text-zinc-500 transition hover:text-white"
                >
                  View Code
                  <span className="text-sm">↗</span>
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-xs text-violet-400 transition hover:text-violet-300"
                  >
                    Live Demo
                    <span className="text-sm">↗</span>
                  </a>
                )}
              </div>


            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
