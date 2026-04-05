"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const commands = [
  { prompt: "$ ", cmd: "npm run deploy --production", delay: 60 },
  { prompt: "", cmd: "✓ Building optimized bundle...", delay: 30 },
  { prompt: "", cmd: "✓ Compiled 247 modules in 3.2s", delay: 30 },
  { prompt: "", cmd: "✓ Running AI agent health checks...", delay: 30 },
  { prompt: "", cmd: "  → Copilot Studio Agent: connected", delay: 30 },
  { prompt: "", cmd: "  → Power Automate Flow: active", delay: 30 },
  { prompt: "", cmd: "  → LLM Pipeline: ready (latency: 45ms)", delay: 30 },
  { prompt: "", cmd: "✓ Database migrations applied (MSSQL)", delay: 30 },
  { prompt: "", cmd: "✓ Grafana dashboards synced", delay: 30 },
  { prompt: "", cmd: "✓ All systems operational", delay: 30 },
  { prompt: "", cmd: "", delay: 20 },
  { prompt: "$ ", cmd: "echo 'Deployed successfully! 🚀'", delay: 60 },
  { prompt: "", cmd: "Deployed successfully! 🚀", delay: 30 },
];

export default function Terminal() {
  const [visibleLines, setVisibleLines] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (visibleLines >= commands.length) {
      const resetTimeout = setTimeout(() => {
        setVisibleLines(0);
        setCharIndex(0);
      }, 4000);
      return () => clearTimeout(resetTimeout);
    }

    const currentCmd = commands[visibleLines];
    const fullText = currentCmd.prompt + currentCmd.cmd;

    if (charIndex < fullText.length) {
      const timeout = setTimeout(
        () => setCharIndex((prev) => prev + 1),
        currentCmd.delay
      );
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setVisibleLines((prev) => prev + 1);
        setCharIndex(0);
      }, 200);
      return () => clearTimeout(timeout);
    }
  }, [visibleLines, charIndex]);

  return (
    <motion.div
      className="glass-card rounded-2xl overflow-hidden neon-border-hover"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-glass-border bg-white/[0.02]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="text-xs text-foreground/30 font-mono ml-2">terminal — zsh</span>
      </div>

      {/* Terminal body */}
      <div className="p-4 font-mono text-[12px] sm:text-[13px] leading-relaxed min-h-[280px]">
        {commands.slice(0, visibleLines).map((line, i) => (
          <div key={i} className="flex">
            {line.prompt && (
              <span className="text-neon-cyan">{line.prompt}</span>
            )}
            <span
              className={
                line.cmd.startsWith("✓")
                  ? "text-green-400/80"
                  : line.cmd.startsWith("  →")
                  ? "text-neon-purple/70"
                  : line.cmd.includes("🚀")
                  ? "text-foreground/80"
                  : "text-foreground/50"
              }
            >
              {line.cmd}
            </span>
          </div>
        ))}

        {/* Current typing line */}
        {visibleLines < commands.length && (
          <div className="flex">
            <span className="text-foreground/50">
              {(commands[visibleLines].prompt + commands[visibleLines].cmd).substring(
                0,
                charIndex
              )}
            </span>
            <motion.span
              className="inline-block w-[7px] h-[15px] bg-neon-cyan/70 ml-[1px]"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.6, repeat: Infinity }}
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}
