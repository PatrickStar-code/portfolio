"use client";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { GithubIcon, ExternalLink, X } from "lucide-react";

export interface IProject {
  image: string;
  title: string;
  description: string;
  link: string;
  technologies: string[];
  gitHubUrl: string;
}

const ProjectArrayList: IProject[] = [
  {
    image: "/images/notebookly.png",
    title: "Notebookly",
    description:
      "Notebookly é um projeto que simula um diário digital. O objetivo é permitir que o usuário crie cadernos e notas, podendo registrar seus sentimentos e pensamentos em cada nota criada.",
    link: "https://notebookly.vercel.app/Main",
    gitHubUrl: "https://github.com/PatrickStar-code/notebookly",
    technologies: ["Next", "Tailwind", "TypeScript", "Prisma", "NextAuth"],
  },
  {
    image: "/images/AcLandingPage.png",
    title: "AC LandingPage",
    description: "Minha primeira Landing Page Vendida feita para um fotógrafo.",
    link: "https://patrickstar-code.github.io/LandingPage_Arthur/#/",
    gitHubUrl: "https://github.com/PatrickStar-code/LandingPage_Arthur",
    technologies: ["React", "Tailwind", "TypeScript"],
  },
  {
    image: "/images/NewAcLandingPage.png",
    title: "New AC LandingPage",
    description: "Modelo Reformulado da landing Page Antiga.",
    link: "https://arthurcesarfotografia.vercel.app/",
    gitHubUrl: "https://github.com/PatrickStar-code/arthurfotografia",
    technologies: [
      "React",
      "Tailwind",
      "TypeScript",
      "Next.js",
      "Framer Motion",
    ],
  },
  {
    image: "/images/GymLogApi.jpg",
    title: "GymLog Api",
    description: "API Completa para meu projeto GymLog.",
    link: "https://github.com/PatrickStar-code/GymLogApi",
    gitHubUrl: "https://github.com/PatrickStar-code/GymLogApi",
    technologies: ["Spring Boot", "Java", "Spring Security", "PostgreSQL"],
  },
  {
    image: "/images/PixelSurvival.png",
    title: "PixelSurvival",
    description:
      "Jogo criado em Python para projeto da faculdade Inspirado em Vampire Survivor.",
    link: "https://github.com/PatrickStar-code/Pixel-Survival",
    gitHubUrl: "https://github.com/PatrickStar-code/Pixel-Survival",
    technologies: ["Python"],
  },
  {
    image: "/images/AlpacaGenerator.png",
    title: "Alpaca Generator",
    description: "Gere sua alpaca estilosa.",
    link: "https://patrickstar-code.github.io/AlpacaGenerator/",
    gitHubUrl: "https://github.com/PatrickStar-code/AlpacaGenerator",
    technologies: ["HTML", "CSS", "Typescript", "React", "Styled Components"],
  },
];

export function ProjectsSection() {
  const [active, setActive] = useState<IProject | null>(null);
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    document.body.style.overflow = active ? "hidden" : "auto";
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  return (
    <div
      className="w-full min-h-screen py-24 px-6 flex flex-col items-center relative coral-divider"
      id="projetos"
    >
      <motion.div
        className="flex items-center gap-3 mb-4"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div
          className="h-px w-10"
          style={{ background: "linear-gradient(90deg, transparent, #2EC4B6)" }}
        />
        <span
          className="text-sm font-semibold tracking-[0.2em] uppercase"
          style={{ color: "#2EC4B6" }}
        >
          Portfólio
        </span>
        <div
          className="h-px w-10"
          style={{ background: "linear-gradient(90deg, #2EC4B6, transparent)" }}
        />
      </motion.div>

      <motion.h2
        className="text-5xl md:text-6xl font-extrabold mb-14 text-center"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        viewport={{ once: true }}
      >
        <span style={{ color: "#F8FAFC" }}>Meus </span>
        <span className="turquoise-text">Projetos</span>
      </motion.h2>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-10"
            style={{
              backdropFilter: "blur(8px)",
              background: "rgba(1,26,46,0.75)",
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {active && (
          <div className="fixed inset-0 grid place-items-center z-[100] p-4">
            <motion.button
              key={`close-${active.title}-${id}`}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex absolute top-4 right-4 lg:hidden items-center justify-center w-10 h-10 rounded-full"
              style={{
                background: "rgba(46,196,182,0.15)",
                border: "1px solid rgba(46,196,182,0.4)",
                color: "#2EC4B6",
              }}
              onClick={() => setActive(null)}
            >
              <X size={18} />
            </motion.button>

            <motion.div
              layoutId={`card-${active.title}-${id}`}
              ref={ref}
              className="w-full max-w-[680px] max-h-[90vh] flex flex-col overflow-hidden rounded-3xl"
              style={{
                background: "rgba(1, 42, 74, 0.85)",
                backdropFilter: "blur(24px)",
                border: "1px solid rgba(46,196,182,0.25)",
                boxShadow:
                  "0 24px 80px rgba(1,26,46,0.9), 0 0 0 1px rgba(46,196,182,0.1)",
              }}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <motion.div
                layoutId={`image-${active.title}-${id}`}
                className="relative"
              >
                <img
                  src={active.image}
                  alt={active.title}
                  className="w-full h-64 md:h-80 object-cover object-top"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(1,42,74,0.9) 0%, transparent 60%)",
                  }}
                />
                <button
                  className="hidden lg:flex absolute top-3 right-3 items-center justify-center w-8 h-8 rounded-full transition-all"
                  style={{
                    background: "rgba(1,42,74,0.8)",
                    border: "1px solid rgba(46,196,182,0.4)",
                    color: "#2EC4B6",
                  }}
                  onClick={() => setActive(null)}
                >
                  <X size={14} />
                </button>
              </motion.div>

              <div className="p-6 overflow-y-auto flex-1">
                <motion.h3
                  layoutId={`title-${active.title}-${id}`}
                  className="text-2xl font-bold mb-2"
                  style={{ color: "#F8FAFC" }}
                >
                  {active.title}
                </motion.h3>
                <motion.p
                  layoutId={`description-${active.description}-${id}`}
                  className="text-base mb-5 leading-relaxed"
                  style={{ color: "#F4EBD0CC" }}
                >
                  {active.description}
                </motion.p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {active.technologies.map((tech, i) => (
                    <motion.span
                      key={i}
                      className="tech-badge"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 * i }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                <div className="flex gap-3 flex-wrap">
                  <motion.a
                    href={active.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-turquoise inline-flex items-center gap-2 text-sm"
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <ExternalLink size={14} /> Acessar Projeto
                  </motion.a>
                  <motion.a
                    href={active.gitHubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm px-5 py-3 rounded-full font-bold transition-all duration-300"
                    style={{
                      background: "rgba(46,196,182,0.1)",
                      border: "1px solid rgba(46,196,182,0.35)",
                      color: "#2EC4B6",
                    }}
                    initial={{ opacity: 0, x: 15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 }}
                    whileHover={{
                      background: "rgba(46,196,182,0.2)",
                      boxShadow: "0 0 20px rgba(46,196,182,0.3)",
                    }}
                  >
                    <GithubIcon size={14} /> GitHub
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ul className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ProjectArrayList.map((project, index) => (
          <motion.li
            layoutId={`card-${project.title}-${id}`}
            key={project.title}
            onClick={() => setActive(project)}
            className="glass-card group cursor-pointer overflow-hidden rounded-2xl flex flex-col"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * index, duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ y: -8, transition: { duration: 0.25 } }}
          >
            <motion.div
              layoutId={`image-${project.title}-${id}`}
              className="relative overflow-hidden"
            >
              <img
                src={project.image}
                alt={project.title}
                className="h-48 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                style={{
                  background: "rgba(1,42,74,0.7)",
                  backdropFilter: "blur(4px)",
                }}
              >
                <span
                  className="text-sm font-semibold px-4 py-2 rounded-full"
                  style={{
                    background: "rgba(46,196,182,0.2)",
                    border: "1px solid rgba(46,196,182,0.5)",
                    color: "#2EC4B6",
                  }}
                >
                  Ver detalhes →
                </span>
              </div>
            </motion.div>

            <div className="p-5 flex flex-col gap-3 flex-1">
              <motion.h3
                layoutId={`title-${project.title}-${id}`}
                className="font-bold text-lg group-hover:text-[#2EC4B6] transition-colors duration-300"
                style={{ color: "#F8FAFC" }}
              >
                {project.title}
              </motion.h3>

              <div className="flex flex-wrap gap-1.5">
                {project.technologies.slice(0, 3).map((tech, i) => (
                  <span key={i} className="tech-badge">
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      color: "#F4EBD099",
                      border: "1px solid rgba(244,235,208,0.15)",
                    }}
                  >
                    +{project.technologies.length - 3}
                  </span>
                )}
              </div>

              <div
                className="mt-auto h-px w-0 group-hover:w-full transition-all duration-500 rounded-full"
                style={{
                  background: "linear-gradient(90deg, #2EC4B6, #FF7F50)",
                }}
              />
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
