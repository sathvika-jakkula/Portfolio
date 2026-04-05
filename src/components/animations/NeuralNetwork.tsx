"use client";

import { motion } from "framer-motion";

const layers = [
  { nodes: 4, x: 40 },
  { nodes: 6, x: 120 },
  { nodes: 8, x: 200 },
  { nodes: 6, x: 280 },
  { nodes: 3, x: 360 },
];

function getNodeY(layerNodes: number, nodeIndex: number, height: number) {
  const spacing = height / (layerNodes + 1);
  return spacing * (nodeIndex + 1);
}

export default function NeuralNetwork() {
  const height = 220;
  const connections: {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    delay: number;
  }[] = [];

  for (let l = 0; l < layers.length - 1; l++) {
    for (let i = 0; i < layers[l].nodes; i++) {
      for (let j = 0; j < layers[l + 1].nodes; j++) {
        connections.push({
          x1: layers[l].x,
          y1: getNodeY(layers[l].nodes, i, height),
          x2: layers[l + 1].x,
          y2: getNodeY(layers[l + 1].nodes, j, height),
          delay: (l * 0.3 + i * 0.05 + j * 0.02),
        });
      }
    }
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
        <span className="text-xs text-foreground/30 font-mono ml-2">neural-network.ai</span>
        <span className="ml-auto text-[10px] text-foreground/20 font-mono">5-layer MLP</span>
      </div>

      <div className="p-4">
        <svg viewBox="0 0 400 220" className="w-full h-auto">
          {/* Connections */}
          {connections.map((conn, i) => (
            <motion.line
              key={i}
              x1={conn.x1}
              y1={conn.y1}
              x2={conn.x2}
              y2={conn.y2}
              stroke="rgba(168, 85, 247, 0.08)"
              strokeWidth="0.5"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: conn.delay, duration: 0.3 }}
            />
          ))}

          {/* Signal pulses on select connections */}
          {connections
            .filter((_, i) => i % 7 === 0)
            .map((conn, i) => (
              <motion.circle
                key={`pulse-${i}`}
                r="2"
                fill="#a855f7"
                filter="url(#glow)"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <animateMotion
                  dur={`${1.5 + i * 0.3}s`}
                  repeatCount="indefinite"
                  path={`M${conn.x1},${conn.y1} L${conn.x2},${conn.y2}`}
                />
                <animate
                  attributeName="opacity"
                  values="0;1;1;0"
                  dur={`${1.5 + i * 0.3}s`}
                  repeatCount="indefinite"
                />
              </motion.circle>
            ))}

          {/* Glow filter */}
          <defs>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Nodes */}
          {layers.map((layer, l) =>
            Array.from({ length: layer.nodes }, (_, n) => {
              const y = getNodeY(layer.nodes, n, height);
              const colors = ["#00f0ff", "#a855f7", "#f472b6", "#10b981", "#f59e0b"];
              const color = colors[l % colors.length];
              return (
                <motion.g key={`${l}-${n}`}>
                  {/* Outer glow */}
                  <motion.circle
                    cx={layer.x}
                    cy={y}
                    r="8"
                    fill={color}
                    opacity={0.1}
                    animate={{ r: [8, 12, 8], opacity: [0.1, 0.2, 0.1] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: l * 0.2 + n * 0.1,
                    }}
                  />
                  {/* Node */}
                  <motion.circle
                    cx={layer.x}
                    cy={y}
                    r="5"
                    fill="#050510"
                    stroke={color}
                    strokeWidth="1.5"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + l * 0.15 + n * 0.05, duration: 0.3 }}
                  />
                  {/* Inner dot */}
                  <motion.circle
                    cx={layer.x}
                    cy={y}
                    r="2"
                    fill={color}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + l * 0.15 + n * 0.05 }}
                    animate={{ opacity: [0.5, 1, 0.5] }}
                  />
                </motion.g>
              );
            })
          )}
        </svg>

        {/* Labels */}
        <div className="flex justify-between px-4 mt-2">
          {["Input", "Hidden 1", "Hidden 2", "Hidden 3", "Output"].map((label) => (
            <span key={label} className="text-[9px] text-foreground/20 font-mono">{label}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
