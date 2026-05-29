import { useState } from "react";

function App() {
  const [copied, setCopied] = useState(false);
  const email = "vignesh.thallam.99@gmail.com";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const projects = [
    {
      title: "MLB Moneyline & Player Prop Predictor",
      tech: ["Python", "Streamlit", "pandas", "scikit-learn"],
      description:
        "Predictive analytics app for MLB moneyline and player prop forecasting using statistical modeling, live sports APIs, sportsbook implied probabilities, feature engineering, and expected value analysis.",
      github: "https://github.com/vthallam70/mlb-prop-predictor",
    },
    {
      title: "Hospital Readmission Risk Analysis",
      tech: ["R", "R Markdown", "dplyr", "ggplot2"],
      description:
        "Analyzed 100k+ hospital patient records to identify factors associated with 30-day readmission risk using exploratory data analysis, logistic regression, and healthcare data visualization.",
      github: "https://github.com/vthallam70/hospital-readmission-analysis",
    },
    {
      title: "Distributed CIFAR-10 Training System",
      tech: ["Python", "PyTorch", "CUDA", "Slurm", "HPC"],
      description:
        "Distributed deep learning training using PyTorch Distributed Data Parallel across multiple GPUs. Evaluated training throughput, scalability, and model performance on an HPC cluster.",
      github: "https://github.com/vthallam70/cifar10-ddp-training-system",
    },
    {
      title: "Concurrent Web Scraper",
      tech: ["Go", "Goroutines", "Concurrency"],
      description:
        "Concurrent web scraping tool in Go using goroutines to process data from multiple pages simultaneously, improving throughput through parallel request handling.",
      github: "https://github.com/vthallam70/webscraper",
    },
  ];

  const skillGroups = [
    {
      label: "Languages",
      items: ["Python", "R", "Go", "Java", "C", "SQL"],
    },
    {
      label: "ML & Data",
      items: [
        "PyTorch",
        "scikit-learn",
        "pandas",
        "ggplot2",
        "Statistical Analysis",
        "Data Visualization",
        "Data Cleaning",
      ],
    },
    {
      label: "Systems & Tools",
      items: [
        "Streamlit",
        "Tableau",
        "Git",
        "HPC / Slurm",
        "Concurrent Programming",
        "RStudio",
        "VS Code",
      ],
    },
  ];

  const ArrowIcon = () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="inline-block ml-1.5 -mt-px transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-950 text-white">
      {/* Background dot grid */}
      <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-60" />

      {/* Navbar */}
      <nav className="sticky top-0 z-30 backdrop-blur-md bg-slate-950/70 border-b border-slate-900">
        <div className="max-w-5xl mx-auto flex justify-between items-center px-6 py-4">
          <a href="#top" className="text-base font-semibold tracking-tight">
            Vignesh Thallam
          </a>

          <div className="hidden sm:flex gap-7 text-sm text-slate-400">
            <a href="#projects" className="hover:text-white transition">
              Projects
            </a>
            <a href="#skills" className="hover:text-white transition">
              Skills
            </a>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </div>
        </div>
      </nav>

      <main id="top" className="relative max-w-5xl mx-auto px-6">
        {/* Hero */}
        <section className="relative pt-24 pb-32">
          <div className="blob blob-1" />
          <div className="blob blob-2" />

          <div className="relative fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 rounded-full border border-slate-800 bg-slate-900/60 text-xs text-slate-300">
              <span className="status-dot" />
              Open to SWE & data internships
            </div>

            <p className="text-sm font-medium uppercase tracking-[0.18em] text-blue-400 mb-5">
              CMDA · Data · Software
            </p>

            <h1 className="text-5xl sm:text-6xl font-bold leading-[1.05] tracking-tight mb-7">
              <span className="gradient-text">
                Building data-driven software,
              </span>
              <br />
              ML projects, and statistical
              <br />
              analysis tools.
            </h1>

            <p className="max-w-2xl text-lg text-slate-300 leading-relaxed">
              I'm a Computational Modeling & Data Analytics student at
              Virginia Tech working across Python, R, and Go — with focus on
              statistical modeling, applied machine learning, and
              performance-aware systems.
            </p>

            <div className="flex flex-wrap gap-3 mt-10">
              <a
                href="#projects"
                className="group inline-flex items-center bg-white text-slate-950 px-5 py-3 rounded-lg font-medium hover:bg-blue-100 transition"
              >
                See my work
                <ArrowIcon />
              </a>

              <a
                href="https://github.com/vthallam70"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center border border-slate-700 hover:border-slate-500 hover:bg-slate-900 px-5 py-3 rounded-lg font-medium transition"
              >
                GitHub
                <ArrowIcon />
              </a>

              <a
                href={`mailto:${email}`}
                className="inline-flex items-center text-slate-300 hover:text-white px-5 py-3 rounded-lg font-medium transition"
              >
                Get in touch
              </a>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="relative pb-32">
          <div className="flex items-baseline justify-between mb-10">
            <h2 className="text-3xl font-bold tracking-tight">
              Selected projects
            </h2>
            <a
              href="https://github.com/vthallam70"
              target="_blank"
              rel="noreferrer"
              className="group text-sm text-slate-400 hover:text-white transition"
            >
              All on GitHub
              <ArrowIcon />
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {projects.map((project) => (
              <a
                key={project.title}
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-card group block rounded-xl p-6 bg-slate-900/60 border border-slate-800"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-lg font-semibold leading-snug">
                    {project.title}
                  </h3>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-slate-500 group-hover:text-blue-400 transition flex-shrink-0 mt-1"
                  >
                    <path d="M7 17L17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-1 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="relative pb-32">
          <h2 className="text-3xl font-bold tracking-tight mb-10">
            Skills & tools
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {skillGroups.map((group) => (
              <div key={group.label}>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-blue-400 mb-4">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-sm px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative pb-24">
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-10">
            <h2 className="text-3xl font-bold tracking-tight mb-3">
              Let's build something.
            </h2>
            <p className="text-slate-400 mb-8 max-w-xl">
              I'm always up for interesting data, ML, or systems work —
              internships, collaborations, or just a chat.
            </p>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={copyEmail}
                className="group inline-flex items-center gap-2 bg-white text-slate-950 px-5 py-3 rounded-lg font-medium hover:bg-blue-100 transition"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {copied ? (
                    <path d="M20 6L9 17l-5-5" />
                  ) : (
                    <>
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
                    </>
                  )}
                </svg>
                {copied ? "Copied!" : email}
              </button>

              <a
                href="https://github.com/vthallam70"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center border border-slate-700 hover:border-slate-500 hover:bg-slate-900 px-5 py-3 rounded-lg font-medium transition"
              >
                GitHub
                <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-slate-900 py-8 text-sm text-slate-500 flex flex-wrap justify-between gap-2">
          <span>© {new Date().getFullYear()} Vignesh Thallam</span>
          <span>Built with React & Tailwind</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
