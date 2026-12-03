import { motion, useAnimation } from "framer-motion";
import { useState } from "react";

export default function Bubble() {
  const [, setExploded] = useState(false);
  const controls = useAnimation();

  const handleClick = () => {
    setExploded(true);
    controls.start({
      scale: 2.5,
      opacity: 0,
      transition: { duration: 2.5 },
    });

    setTimeout(() => {
      setExploded(false);
      controls.start({ scale: 1, opacity: 1, transition: { duration: 0.5 } });
    }, 3000);
  };

  return (
    <div
      className="flex justify-center items-center relative"
      style={{ height: "420px", width: "420px" }}
    >
      <motion.div
        className="flex justify-center items-center relative"
        animate={{
          y: ["0%", "-8%", "0%"],
          rotate: [0, 2, -2, 0],
        }}
        transition={{
          duration: 4,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        <motion.img
          src="/images/me.jpeg"
          alt="Patrick da Silva Almeida"
          className="rounded-full object-cover"
          style={{
            width: "19rem",
            height: "19rem",
            zIndex: 10,
            objectPosition: "center top",
          }}
        />

        <motion.div
          className="rounded-full absolute cursor-pointer"
          style={{
            width: "21rem",
            height: "21rem",
            background:
              "radial-gradient(ellipse at 35% 30%, rgba(248,250,252,0.12) 0%, rgba(46,196,182,0.08) 40%, rgba(1,42,74,0.05) 100%)",
            border: "1.5px solid rgba(46,196,182,0.35)",
            boxShadow:
              "inset 0 4px 20px rgba(46,196,182,0.1), 0 0 40px rgba(46,196,182,0.15)",
            zIndex: 20,
          }}
          animate={controls}
          onClick={handleClick}
        />

        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            top: "14%",
            left: "20%",
            width: "25%",
            height: "18%",
            background:
              "radial-gradient(ellipse, rgba(248,250,252,0.25) 0%, transparent 100%)",
            transform: "rotate(-30deg)",
            zIndex: 21,
          }}
        />
      </motion.div>

      {[
        { top: "10%", left: "78%", size: 10, delay: "0s" },
        { top: "75%", left: "8%", size: 7, delay: "1.5s" },
        { top: "20%", left: "12%", size: 5, delay: "2.5s" },
        { top: "80%", left: "80%", size: 8, delay: "0.8s" },
        { top: "55%", left: "88%", size: 6, delay: "3s" },
      ].map((b, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            top: b.top,
            left: b.left,
            width: b.size,
            height: b.size,
            border: "1px solid rgba(46,196,182,0.5)",
            background:
              "radial-gradient(circle at 30% 30%, rgba(248,250,252,0.2), transparent)",
            animation: `float 4s ease-in-out infinite ${b.delay}`,
          }}
        />
      ))}
    </div>
  );
}
