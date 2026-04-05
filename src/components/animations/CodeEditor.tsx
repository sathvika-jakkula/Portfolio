"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const codeLines = [
  { text: "import", color: "#c678dd" },
  { text: " { useState }", color: "#e5c07b" },
  { text: " from", color: "#c678dd" },
  { text: " 'react'", color: "#98c379" },
  { text: ";", color: "#abb2bf" },
  { text: "\n", color: "" },
  { text: "const", color: "#c678dd" },
  { text: " App", color: "#61afef" },
  { text: " = () ", color: "#abb2bf" },
  { text: "=>", color: "#c678dd" },
  { text: " {", color: "#abb2bf" },
  { text: "\n  ", color: "" },
  { text: "const", color: "#c678dd" },
  { text: " [data, setData]", color: "#e5c07b" },
  { text: " = ", color: "#abb2bf" },
  { text: "useState", color: "#61afef" },
  { text: "([]);", color: "#abb2bf" },
  { text: "\n\n  ", color: "" },
  { text: "return", color: "#c678dd" },
  { text: " (", color: "#abb2bf" },
  { text: "\n    ", color: "" },
  { text: "<", color: "#abb2bf" },
  { text: "Dashboard", color: "#e06c75" },
  { text: "\n      ", color: "" },
  { text: "theme", color: "#d19a66" },
  { text: "=", color: "#abb2bf" },
  { text: '"futuristic"', color: "#98c379" },
  { text: "\n      ", color: "" },
  { text: "animated", color: "#d19a66" },
  { text: "={", color: "#abb2bf" },
  { text: "true", color: "#d19a66" },
  { text: "}", color: "#abb2bf" },
  { text: "\n      ", color: "" },
  { text: "data", color: "#d19a66" },
  { text: "={", color: "#abb2bf" },
  { text: "data", color: "#e5c07b" },
  { text: "}", color: "#abb2bf" },
  { text: "\n    ", color: "" },
  { text: "/>", color: "#abb2bf" },
  { text: "\n  ", color: "" },
  { text: ");", color: "#abb2bf" },
  { text: "\n", color: "" },
  { text: "};", color: "#abb2bf" },
];

export default function CodeEditor() {
  const [visibleChars, setVisibleChars] = useState(0);

  const fullText = codeLines.map((l) => l.text).join("");

  useEffect(() => {
    if (visibleChars >= fullText.length) {
      const resetTimeout = setTimeout(() => setVisibleChars(0), 3000);
      return () => clearTimeout(resetTimeout);
    }

    const timeout = setTimeout(() => {
      setVisibleChars((prev) => prev + 1);
    }, 45);

    return () => clearTimeout(timeout);
  }, [visibleChars, fullText.length]);

  // Build colored output up to visibleChars
  let charCount = 0;
  const rendered: React.ReactNode[] = [];

  for (let i = 0; i < codeLines.length; i++) {
    const segment = codeLines[i];
    const segStart = charCount;
    const segEnd = charCount + segment.text.length;

    if (segStart >= visibleChars) break;

    const visiblePart = segment.text.substring(
      0,
      Math.min(segment.text.length, visibleChars - segStart)
    );

    if (visiblePart.includes("\n")) {
      const parts = visiblePart.split("\n");
      parts.forEach((part, pi) => {
        if (pi > 0) rendered.push(<br key={`br-${i}-${pi}`} />);
        if (part)
          rendered.push(
            <span key={`${i}-${pi}`} style={{ color: segment.color }}>
              {part}
            </span>
          );
      });
    } else {
      rendered.push(
        <span key={i} style={{ color: segment.color }}>
          {visiblePart}
        </span>
      );
    }

    charCount = segEnd;
  }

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
        <span className="text-xs text-foreground/30 font-mono ml-2">App.tsx</span>
        <div className="ml-auto flex gap-3">
          <span className="text-[10px] text-foreground/20 font-mono">TypeScript React</span>
        </div>
      </div>

      {/* Line numbers + code */}
      <div className="flex">
        <div className="py-4 px-3 border-r border-glass-border select-none">
          {Array.from({ length: 14 }, (_, i) => (
            <div key={i} className="text-[11px] text-foreground/15 font-mono leading-[1.65] text-right w-5">
              {i + 1}
            </div>
          ))}
        </div>
        <div className="py-4 px-4 flex-1 overflow-hidden">
          <pre className="text-[12px] sm:text-[13px] font-mono leading-[1.65] whitespace-pre-wrap">
            {rendered}
            <motion.span
              className="inline-block w-[7px] h-[15px] bg-neon-cyan/70 ml-[1px] align-middle"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </pre>
        </div>
      </div>

      {/* Status bar */}
      <div className="flex items-center justify-between px-4 py-1.5 border-t border-glass-border bg-white/[0.02] text-[10px] font-mono text-foreground/20">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            Ready
          </span>
          <span>Ln 1, Col {visibleChars > 0 ? Math.min(visibleChars, 40) : 1}</span>
        </div>
        <span>UTF-8</span>
      </div>
    </motion.div>
  );
}
