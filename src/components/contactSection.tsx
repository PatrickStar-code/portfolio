import { motion } from "framer-motion";
import { Linkedin, Mail, Phone } from "lucide-react";

const contacts = [
  {
    icon: <Mail size={22} />,
    label: "Email",
    value: "patrick.almeida06@gmail.com",
    href: "mailto:patrick.almeida06@gmail.com",
    color: "#2EC4B6",
  },
  {
    icon: <Linkedin size={22} />,
    label: "LinkedIn",
    value: "patricksilvaalmeida",
    href: "https://www.linkedin.com/in/patricksilvaalmeida/",
    color: "#FF7F50",
  },
  {
    icon: <Phone size={22} />,
    label: "Celular",
    value: "(32) 98844-4406",
    href: "tel:+5532988444406",
    color: "#2EC4B6",
  },
];

export default function ContactSection() {
  return (
    <section
      className="min-h-screen py-24 px-6 flex flex-col items-center justify-center relative coral-divider"
      id="contato"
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
          style={{ background: "linear-gradient(90deg, transparent, #FF7F50)" }}
        />
        <span
          className="text-sm font-semibold tracking-[0.2em] uppercase"
          style={{ color: "#FF7F50" }}
        >
          Contato
        </span>
        <div
          className="h-px w-10"
          style={{ background: "linear-gradient(90deg, #FF7F50, transparent)" }}
        />
      </motion.div>

      <motion.h2
        className="text-5xl md:text-6xl font-extrabold text-center mb-4"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <span style={{ color: "#F8FAFC" }}>Vamos </span>
        <span className="shimmer-text">conversar?</span>
      </motion.h2>

      <motion.p
        className="text-lg text-center max-w-xl mb-14"
        style={{ color: "#F4EBD0AA" }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.25 }}
      >
        Estou disponível para projetos freelance, oportunidades full-time e
        colaborações criativas.
      </motion.p>

      <motion.div
        className="flex items-center gap-3 mb-14 px-5 py-3 rounded-full glass-card"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <span
          className="w-2.5 h-2.5 rounded-full"
          style={{
            background: "#2EC4B6",
            boxShadow: "0 0 10px #2EC4B6",
            animation: "pulseGlow 2s ease-in-out infinite",
          }}
        />
        <span className="text-sm font-medium" style={{ color: "#2EC4B6" }}>
          Disponível para oportunidades
        </span>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        {contacts.map((contact, index) => (
          <motion.a
            key={index}
            href={contact.href}
            target={contact.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="glass-card group p-8 rounded-2xl flex flex-col items-center text-center transition-all duration-300 no-underline"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.12 }}
            whileHover={{ y: -8, transition: { duration: 0.25 } }}
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"
              style={{
                background: `rgba(${contact.color === "#2EC4B6" ? "46,196,182" : "255,127,80"}, 0.1)`,
                border: `1px solid rgba(${contact.color === "#2EC4B6" ? "46,196,182" : "255,127,80"}, 0.3)`,
                color: contact.color,
                boxShadow: `0 0 20px rgba(${contact.color === "#2EC4B6" ? "46,196,182" : "255,127,80"}, 0.15)`,
              }}
            >
              {contact.icon}
            </div>

            <h3 className="text-lg font-bold mb-2" style={{ color: "#F8FAFC" }}>
              {contact.label}
            </h3>
            <p
              className="text-sm transition-colors duration-300 break-all"
              style={{ color: "#F4EBD0AA" }}
            >
              <span
                className="group-hover:underline"
                style={{ color: contact.color }}
              >
                {contact.value}
              </span>
            </p>

            <div
              className="mt-5 h-px w-0 group-hover:w-full transition-all duration-500 rounded-full"
              style={{
                background: `linear-gradient(90deg, ${contact.color}, transparent)`,
              }}
            />
          </motion.a>
        ))}
      </div>

      <motion.div
        className="mt-24 text-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <p className="text-sm" style={{ color: "#F4EBD044" }}>
          Feito por Patrick da Silva Almeida
        </p>
        <p className="text-xs mt-1" style={{ color: "#F4EBD022" }}>
          © {new Date().getFullYear()} · PatrickStarCode
        </p>
      </motion.div>
    </section>
  );
}
