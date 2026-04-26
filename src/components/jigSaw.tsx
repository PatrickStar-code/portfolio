"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function JigSaw() {
  const [showDialog, setShowDialog] = useState(true);
  const [phrase, setPhrase] = useState("Vamos Jogar um Jogo? 🎮");

  function handleYesClick() {
    setPhrase("Ótimo! Iniciando aventura...");
    setTimeout(() => {
      setShowDialog(false);
    }, 2000);
    window.location.href = "https://8bits-portifolio.vercel.app";
  }

  function handleNoClick() {
    setPhrase("Que pena! Clique em mim se mudar de ideia 👀");
    setTimeout(() => {
      setShowDialog(false);
    }, 3000);
  }

  return (
    <div>
      <a href="https://8bits-portifolio.vercel.app">
        <motion.img
          src="/images/Jigsaw.png"
          alt="Jigsaw Easter Egg"
          className="fixed bottom-0 right-0 w-20 cursor-pointer"
          whileHover={{ scale: 1.08, rotate: -3 }}
          transition={{ type: "spring", stiffness: 300 }}
        />
      </a>

      {showDialog && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.4 }}
          className="fixed bottom-24 right-5 max-w-xs rounded-2xl p-4 shadow-2xl"
          style={{
            background: "rgba(1, 42, 74, 0.88)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(46,196,182,0.25)",
            boxShadow: "0 8px 32px rgba(1,26,46,0.8)",
          }}
        >
          <div
            className="absolute -bottom-2 right-6 w-0 h-0"
            style={{
              borderLeft: "8px solid transparent",
              borderRight: "8px solid transparent",
              borderTop: "8px solid rgba(46,196,182,0.25)",
            }}
          />
          <p className="text-sm font-semibold" style={{ color: "#F4EBD0" }}>
            {phrase}
          </p>

          {phrase === "Vamos Jogar um Jogo? 🎮" && (
            <div className="flex justify-end gap-2 mt-3">
              <button
                className="btn-turquoise px-3 py-1 text-xs"
                style={{ padding: "0.3rem 0.9rem" }}
                onClick={handleYesClick}
              >
                Sim!
              </button>
              <button
                className="px-3 py-1 text-xs rounded-full font-bold transition-all"
                style={{
                  background: "rgba(255,127,80,0.15)",
                  border: "1px solid rgba(255,127,80,0.4)",
                  color: "#FF7F50",
                }}
                onClick={handleNoClick}
              >
                Não
              </button>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
