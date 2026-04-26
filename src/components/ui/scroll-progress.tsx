import { cn } from "@/lib/utils";
import { motion, useScroll, useSpring } from "framer-motion";

interface ScrollProgressProps {
  className?: string;
}

export default function ScrollProgress({ className }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 50,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className={cn(
        "fixed inset-x-0 top-0 z-[1000] h-[3px] origin-left",
        className
      )}
      style={{
        scaleX,
        background: "linear-gradient(90deg, #2EC4B6, #FF7F50, #2EC4B6)",
        boxShadow: "0 0 8px rgba(46, 196, 182, 0.6)",
      }}
    />
  );
}
