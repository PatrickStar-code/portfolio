import { TerminalDemo } from "../terminal";
import { motion } from "framer-motion";

export default function TerminalSection() {
  return (
    <section
      className="w-full min-h-screen flex items-center justify-center p-8 py-24 relative coral-divider"
      id="conhecimentos"
    >
      <div className="w-full max-w-4xl">
        <motion.div
          className="flex items-center justify-center gap-3 mb-4"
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
            Skills
          </span>
          <div
            className="h-px w-10"
            style={{ background: "linear-gradient(90deg, #2EC4B6, transparent)" }}
          />
        </motion.div>

        <motion.h2
          className="text-4xl md:text-5xl font-extrabold text-center mb-10"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <span style={{ color: "#F8FAFC" }}>Conhecimentos</span>{" "}
          <span className="turquoise-text">Técnicos</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(1,42,74,0.8)]"
          style={{
            border: "1px solid rgba(46,196,182,0.2)",
            background: "rgba(1, 26, 46, 0.6)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div
            className="flex items-center gap-2 px-4 py-3 border-b"
            style={{
              background: "rgba(1, 42, 74, 0.8)",
              borderColor: "rgba(46,196,182,0.15)",
            }}
          >
            <span className="w-3 h-3 rounded-full" style={{ background: "#FF7F50" }} />
            <span className="w-3 h-3 rounded-full" style={{ background: "#F4EBD0", opacity: 0.6 }} />
            <span className="w-3 h-3 rounded-full" style={{ background: "#2EC4B6" }} />
            <span
              className="ml-4 text-xs font-mono"
              style={{ color: "rgba(46,196,182,0.6)" }}
            >
              ocean-shell — patrick@bikini-bottom
            </span>
          </div>

          <div className="h-[400px]">
            <TerminalDemo />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
