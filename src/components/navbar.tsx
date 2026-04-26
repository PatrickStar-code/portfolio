import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { Link } from "react-scroll";

interface NavBubble {
  id: number;
  x: number;
  y: number;
  size: number;
}

let bubbleCounter = 0;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [navBubbles, setNavBubbles] = useState<NavBubble[]>([]);

  const links = [
    { name: "Início", href: "inicio" },
    { name: "Sobre", href: "sobre" },
    { name: "Projetos", href: "projetos" },
    { name: "Contato", href: "contato" },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove("dark");
  }, []);

  const spawnBubbles = useCallback((e: React.MouseEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top;

    const newBubbles: NavBubble[] = Array.from({ length: 6 }, () => ({
      id: bubbleCounter++,
      x: x + (Math.random() - 0.5) * 40,
      y,
      size: Math.random() * 14 + 6,
    }));

    setNavBubbles((prev) => [...prev, ...newBubbles]);

    setTimeout(() => {
      setNavBubbles((prev) =>
        prev.filter((b) => !newBubbles.find((nb) => nb.id === b.id)),
      );
    }, 1400);
  }, []);

  return (
    <>
      <div className="fixed inset-0 pointer-events-none z-[200]">
        <AnimatePresence>
          {navBubbles.map((bubble) => (
            <motion.div
              key={bubble.id}
              initial={{ opacity: 0.8, scale: 1, x: bubble.x, y: bubble.y }}
              animate={{
                opacity: 0,
                scale: 0.5,
                y: bubble.y - 120,
                x: bubble.x + (Math.random() - 0.5) * 30,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="absolute rounded-full"
              style={{
                width: bubble.size,
                height: bubble.size,
                border: "1.5px solid rgba(46, 196, 182, 0.7)",
                background:
                  "radial-gradient(circle at 30% 30%, rgba(248,250,252,0.3), rgba(46,196,182,0.05))",
                transform: "translate(-50%, -50%)",
              }}
            />
          ))}
        </AnimatePresence>
      </div>

      <nav
        className={`fixed w-full transition-all duration-500 z-50 ${
          isScrolled
            ? "backdrop-blur-xl border-b border-[rgba(46,196,182,0.15)] shadow-[0_4px_30px_rgba(1,42,74,0.6)]"
            : "backdrop-blur-md"
        }`}
        style={{
          background: isScrolled
            ? "rgba(1, 42, 74, 0.75)"
            : "rgba(1, 42, 74, 0.4)",
        }}
      >
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <motion.a
            href="#inicio"
            className="text-2xl font-bold tracking-tight relative group"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span style={{ color: "#2EC4B6" }}>Patrick</span>
            <span style={{ color: "#2EC4B6" }}>Star</span>
            <span style={{ color: "#F4EBD0" }}>Code</span>
            <span
              className="absolute -bottom-1 left-0 w-0 h-px group-hover:w-full transition-all duration-500"
              style={{
                background: "linear-gradient(90deg, #2EC4B6, #2EC4B6)",
              }}
            />
          </motion.a>

          <div className="hidden md:flex gap-8 items-center">
            {links.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.2, duration: 0.5 }}
              >
                <div
                  className="relative group cursor-pointer"
                  onClick={spawnBubbles}
                >
                  <Link
                    to={item.href}
                    smooth={true}
                    duration={600}
                    offset={-70}
                  >
                    <span
                      className="text-sm font-medium transition-all duration-300 group-hover:text-[#2EC4B6]"
                      style={{ color: "#F4EBD0" }}
                    >
                      {item.name}
                    </span>
                    <span
                      className="absolute -bottom-1 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                      style={{
                        background: "linear-gradient(90deg, #2EC4B6, #FF7F50)",
                      }}
                    />
                    <span
                      className="absolute inset-0 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"
                      style={{
                        background:
                          "radial-gradient(ellipse at center, rgba(46,196,182,0.08) 0%, transparent 70%)",
                        filter: "blur(8px)",
                      }}
                    />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="md:hidden flex items-center">
            <motion.button
              className="p-2 rounded-lg border transition-all duration-300"
              style={{
                borderColor: "rgba(46,196,182,0.3)",
                color: "#2EC4B6",
                background: "rgba(46,196,182,0.05)",
              }}
              onClick={() => setIsOpen(!isOpen)}
              whileTap={{ scale: 0.95 }}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="md:hidden overflow-hidden border-t"
              style={{
                background: "rgba(1, 42, 74, 0.92)",
                backdropFilter: "blur(20px)",
                borderColor: "rgba(46,196,182,0.15)",
              }}
            >
              <ul className="flex flex-col items-center gap-1 py-4 px-4">
                {links.map((item) => (
                  <li key={item.name} className="w-full">
                    <div
                      className="block w-full text-center py-3 rounded-xl transition-all duration-300 cursor-pointer"
                      style={{ color: "#F4EBD0" }}
                      onClick={(e) => {
                        spawnBubbles(e);
                        setIsOpen(false);
                      }}
                    >
                      <Link
                        to={item.href}
                        smooth={true}
                        duration={600}
                        offset={-70}
                      >
                        {item.name}
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
