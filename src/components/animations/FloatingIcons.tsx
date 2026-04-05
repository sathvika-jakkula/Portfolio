"use client";

import { motion } from "framer-motion";

const icons = [
  { symbol: "</>" , x: "10%", y: "20%", color: "#00f0ff", size: "text-2xl", delay: 0 },
  { symbol: "{ }", x: "85%", y: "15%", color: "#a855f7", size: "text-xl", delay: 0.5 },
  { symbol: "⚛", x: "75%", y: "70%", color: "#61dafb", size: "text-3xl", delay: 1 },
  { symbol: "λ", x: "15%", y: "75%", color: "#f59e0b", size: "text-2xl", delay: 1.5 },
  { symbol: "AI", x: "90%", y: "45%", color: "#10b981", size: "text-lg font-bold", delay: 2 },
  { symbol: "📊", x: "5%", y: "50%", color: "#fff", size: "text-2xl", delay: 0.8 },
  { symbol: "∑", x: "50%", y: "8%", color: "#f472b6", size: "text-2xl", delay: 1.2 },
  { symbol: ">>", x: "60%", y: "85%", color: "#6366f1", size: "text-xl font-mono", delay: 1.8 },
];

export default function FloatingIcons() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map((icon, i) => (
        <motion.div
          key={i}
          className={`absolute ${icon.size} font-mono select-none`}
          style={{
            left: icon.x,
            top: icon.y,
            color: icon.color,
            opacity: 0.15,
            textShadow: `0 0 20px ${icon.color}40`,
          }}
          animate={{
            y: [0, -20, 0, 15, 0],
            x: [0, 10, -5, 8, 0],
            rotate: [0, 5, -3, 4, 0],
            opacity: [0.1, 0.2, 0.15, 0.2, 0.1],
          }}
          transition={{
            duration: 8 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: icon.delay,
          }}
        >
          {icon.symbol}
        </motion.div>
      ))}
    </div>
  );
}
