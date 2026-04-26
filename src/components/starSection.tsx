import { motion } from "framer-motion";
import TypingAnimation from "./ui/typing-animation";
import Bubble from "./bubble";
import { Link } from "react-scroll";

export default function StartSection() {
  return (
    <section
      className="w-full min-h-screen flex flex-col md:flex-row gap-8 items-center justify-center relative overflow-hidden coral-divider"
      id="inicio"
      style={{ paddingTop: "80px" }}
    >
      <div
        className="absolute top-1/4 left-8 w-32 h-32 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(46,196,182,0.08) 0%, transparent 70%)",
          animation: "float 7s ease-in-out infinite",
          filter: "blur(8px)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-12 w-24 h-24 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,127,80,0.08) 0%, transparent 70%)",
          animation: "float 9s ease-in-out infinite 2s",
          filter: "blur(8px)",
        }}
      />

      <div className="text-left mt-8 md:mt-0 w-full px-6 md:w-1/2 md:pl-16 lg:pl-24">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <div
            className="h-px w-10"
            style={{
              background: "linear-gradient(90deg, transparent, #2EC4B6)",
            }}
          />
          <span
            className="text-sm font-semibold tracking-[0.2em] uppercase"
            style={{ color: "#2EC4B6" }}
          >
            Olá, Mundo!
          </span>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-6xl font-extrabold leading-tight mb-4"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <span style={{ color: "#F8FAFC" }}>Meu nome é </span>
          <br />
          <span className="shimmer-text">Patrick da Silva Almeida</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <TypingAnimation
            className="text-2xl font-normal"
            style={{ color: "#F4EBD0" }}
          >
            Desenvolvedor Web Full Stack
          </TypingAnimation>
        </motion.div>

        <motion.div
          className="flex flex-wrap gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Link to="projetos" smooth={true} duration={700} offset={-70}>
            <button className="btn-turquoise text-sm">Ver Projetos 🪸</button>
          </Link>
          <Link to="contato" smooth={true} duration={700} offset={-70}>
            <button
              className="btn-turquoise text-sm"
              style={{ animation: "pulseGlow 3s ease-in-out infinite" }}
            >
              Entrar em Contato
            </button>
          </Link>
        </motion.div>

        <motion.div
          className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{
              background: "#2EC4B6",
              boxShadow: "0 0 8px #2EC4B6",
              animation: "pulseGlow 2s ease-in-out infinite",
            }}
          />
          <span className="text-sm" style={{ color: "#F4EBD0" }}>
            Disponível para oportunidades
          </span>
        </motion.div>
      </div>

      <div className="md:w-1/2 flex justify-center items-center">
        <Bubble />
      </div>
    </section>
  );
}
