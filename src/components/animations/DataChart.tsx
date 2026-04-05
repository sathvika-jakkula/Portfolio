"use client";

import { motion } from "framer-motion";

const barData = [
  { label: "Jan", value: 65, color: "#00f0ff" },
  { label: "Feb", value: 85, color: "#a855f7" },
  { label: "Mar", value: 45, color: "#f472b6" },
  { label: "Apr", value: 92, color: "#10b981" },
  { label: "May", value: 72, color: "#f59e0b" },
  { label: "Jun", value: 88, color: "#6366f1" },
  { label: "Jul", value: 56, color: "#ef4444" },
  { label: "Aug", value: 78, color: "#00f0ff" },
];

const linePoints = [
  { x: 0, y: 70 },
  { x: 40, y: 45 },
  { x: 80, y: 60 },
  { x: 120, y: 30 },
  { x: 160, y: 50 },
  { x: 200, y: 20 },
  { x: 240, y: 35 },
  { x: 280, y: 15 },
];

const pieSectors = [
  { percent: 35, color: "#00f0ff", label: "React" },
  { percent: 25, color: "#a855f7", label: "AI/ML" },
  { percent: 20, color: "#10b981", label: "Data" },
  { percent: 20, color: "#f59e0b", label: "Backend" },
];

export default function DataChart() {
  const pathD = linePoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const areaD = pathD + ` L ${linePoints[linePoints.length - 1].x} 100 L 0 100 Z`;

  // Pie chart calculations
  let cumulativePercent = 0;
  const pieArcs = pieSectors.map((sector) => {
    const startAngle = cumulativePercent * 3.6 * (Math.PI / 180);
    cumulativePercent += sector.percent;
    const endAngle = cumulativePercent * 3.6 * (Math.PI / 180);
    const largeArc = sector.percent > 50 ? 1 : 0;
    const cx = 60,
      cy = 60,
      r = 50;
    const x1 = cx + r * Math.cos(startAngle - Math.PI / 2);
    const y1 = cy + r * Math.sin(startAngle - Math.PI / 2);
    const x2 = cx + r * Math.cos(endAngle - Math.PI / 2);
    const y2 = cy + r * Math.sin(endAngle - Math.PI / 2);
    return {
      ...sector,
      d: `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`,
    };
  });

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
        <span className="text-xs text-foreground/30 font-mono ml-2">analytics-dashboard</span>
        <div className="ml-auto">
          <motion.span
            className="flex items-center gap-1 text-[10px] text-green-400/60 font-mono"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
            LIVE
          </motion.span>
        </div>
      </div>

      <div className="p-5 space-y-6">
        {/* Top stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Total Users", value: "12,847", change: "+12.5%", color: "#00f0ff" },
            { label: "Accuracy", value: "94.2%", change: "+3.1%", color: "#10b981" },
            { label: "Processed", value: "1.2M", change: "+28%", color: "#a855f7" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="rounded-lg border border-glass-border p-3 bg-white/[0.02]"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <p className="text-[10px] text-foreground/30 uppercase tracking-wider">{stat.label}</p>
              <motion.p
                className="text-lg font-bold mt-1"
                style={{ color: stat.color }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                {stat.value}
              </motion.p>
              <p className="text-[10px] text-green-400/70 mt-0.5">{stat.change}</p>
            </motion.div>
          ))}
        </div>

        {/* Bar chart + Line chart row */}
        <div className="grid grid-cols-2 gap-4">
          {/* Bar chart */}
          <div className="rounded-lg border border-glass-border p-3 bg-white/[0.02]">
            <p className="text-[10px] text-foreground/30 uppercase tracking-wider mb-3">Revenue Analytics</p>
            <div className="flex items-end gap-1.5 h-[80px]">
              {barData.map((bar, i) => (
                <div key={bar.label} className="flex-1 flex flex-col items-center gap-1">
                  <motion.div
                    className="w-full rounded-sm"
                    style={{
                      backgroundColor: bar.color,
                      boxShadow: `0 0 8px ${bar.color}30`,
                    }}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${bar.value}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.8,
                      delay: 0.5 + i * 0.08,
                      ease: "easeOut",
                    }}
                  />
                  <span className="text-[8px] text-foreground/20">{bar.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Line chart */}
          <div className="rounded-lg border border-glass-border p-3 bg-white/[0.02]">
            <p className="text-[10px] text-foreground/30 uppercase tracking-wider mb-3">Growth Trend</p>
            <svg viewBox="0 0 280 100" className="w-full h-[80px]">
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Grid lines */}
              {[25, 50, 75].map((y) => (
                <line key={y} x1="0" y1={y} x2="280" y2={y} stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
              ))}
              {/* Area */}
              <motion.path
                d={areaD}
                fill="url(#lineGrad)"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.8 }}
              />
              {/* Line */}
              <motion.path
                d={pathD}
                fill="none"
                stroke="#00f0ff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
              />
              {/* Dots */}
              {linePoints.map((p, i) => (
                <motion.circle
                  key={i}
                  cx={p.x}
                  cy={p.y}
                  r="3"
                  fill="#050510"
                  stroke="#00f0ff"
                  strokeWidth="1.5"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                />
              ))}
            </svg>
          </div>
        </div>

        {/* Pie chart + data table */}
        <div className="grid grid-cols-2 gap-4">
          {/* Pie chart */}
          <div className="rounded-lg border border-glass-border p-3 bg-white/[0.02]">
            <p className="text-[10px] text-foreground/30 uppercase tracking-wider mb-2">Distribution</p>
            <div className="flex items-center gap-3">
              <svg viewBox="0 0 120 120" className="w-[70px] h-[70px]">
                {pieArcs.map((arc, i) => (
                  <motion.path
                    key={arc.label}
                    d={arc.d}
                    fill={arc.color}
                    opacity={0.8}
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 0.8 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.15, duration: 0.5 }}
                    style={{ transformOrigin: "60px 60px" }}
                  />
                ))}
                <circle cx="60" cy="60" r="22" fill="#050510" />
              </svg>
              <div className="flex flex-col gap-1.5">
                {pieSectors.map((s) => (
                  <div key={s.label} className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-sm" style={{ backgroundColor: s.color }} />
                    <span className="text-[9px] text-foreground/40">{s.label}</span>
                    <span className="text-[9px] font-mono" style={{ color: s.color }}>{s.percent}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Live data stream */}
          <div className="rounded-lg border border-glass-border p-3 bg-white/[0.02]">
            <p className="text-[10px] text-foreground/30 uppercase tracking-wider mb-2">Data Pipeline</p>
            <div className="space-y-2">
              {[
                { name: "Ingestion", status: "active", val: "2.4k/s" },
                { name: "Transform", status: "active", val: "1.8k/s" },
                { name: "Analysis", status: "active", val: "950/s" },
                { name: "Export", status: "active", val: "890/s" },
              ].map((row, i) => (
                <motion.div
                  key={row.name}
                  className="flex items-center justify-between"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                >
                  <div className="flex items-center gap-1.5">
                    <motion.div
                      className="w-1.5 h-1.5 rounded-full bg-green-400"
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                    />
                    <span className="text-[10px] text-foreground/40">{row.name}</span>
                  </div>
                  <span className="text-[10px] font-mono text-neon-cyan/60">{row.val}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
