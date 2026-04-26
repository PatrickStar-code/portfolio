import { motion } from "framer-motion";

const skills = [
  {
    title: "Liderança",
    fact: "Liderou uma equipe em um projeto final ",
  },
  {
    title: "Organização",
    fact: "Planejou e executou entregas alinhadas com requisitos definidos.",
  },
  {
    title: "Comunicação",
    fact: "Facilitou a troca de informações entre equipe.",
  },
  {
    title: "Trabalho em equipe",
    fact: "Colaborou com colegas para criar sistemas completos.",
  },
  {
    title: "Atenção aos detalhes",
    fact: "Garantiu a funcionalidade e eficiência de sistemas entregues.",
  },
  {
    title: "Flexibilidade",
    fact: "Adaptou-se a diferentes desafios durante o desenvolvimento de projetos.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="sobre"
      className="min-h-screen py-24 px-6 flex flex-col items-center justify-center relative coral-divider"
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
          Sobre Mim
        </span>
        <div
          className="h-px w-10"
          style={{ background: "linear-gradient(90deg, #2EC4B6, transparent)" }}
        />
      </motion.div>

      <div className="max-w-5xl w-full text-center space-y-10">
        <motion.h2
          className="text-5xl md:text-6xl font-extrabold"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <span className="turquoise-text">Quem sou</span>{" "}
          <span style={{ color: "#F8FAFC" }}>eu?</span>
        </motion.h2>

        <motion.div
          className="glass-card p-8 text-left rounded-2xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-lg leading-relaxed" style={{ color: "#F4EBD0" }}>
            Sou desenvolvedor web formado pelo{" "}
            <span style={{ color: "#2EC4B6", fontWeight: 600 }}>
              SENAI de Juiz de Fora
            </span>
            , com experiência no desenvolvimento de sistemas completos — desde a
            análise de requisitos até a entrega final. Durante minha formação,
            liderei uma equipe no projeto final, aprimorando habilidades em
            liderança e organização.
          </p>
          <p
            className="text-lg leading-relaxed mt-4"
            style={{ color: "#F4EBD0" }}
          >
            Minha conhecimento inclui{" "}
            <span style={{ color: "#FF7F50", fontWeight: 600 }}>
              JavaScript, TypeScript, React, Next.js, PostgressSql, MySql,
              Spring, Java
            </span>{" "}
            e integração de APIs, sempre buscando entregar soluções eficientes e
            inovadoras.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
          {skills.map((item, index) => (
            <motion.div
              key={index}
              className="glass-card p-6 rounded-2xl text-left group cursor-default"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
              whileHover={{
                y: -6,
                transition: { duration: 0.25 },
              }}
            >
              <h3
                className="text-lg font-bold mb-2 group-hover:text-[#2EC4B6] transition-colors duration-300"
                style={{ color: "#F8FAFC" }}
              >
                {item.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#F4EBD0CC" }}
              >
                {item.fact}
              </p>

              <div
                className="mt-4 h-px w-0 group-hover:w-full transition-all duration-500 rounded-full"
                style={{
                  background: "linear-gradient(90deg, #2EC4B6, #FF7F50)",
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
