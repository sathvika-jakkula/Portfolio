"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";
import AIChatWindow from "./animations/AIChatWindow";
import AIApiSnippet from "./animations/AIApiSnippet";

const platforms = [
  {
    name: "Anthropic Claude",
    desc: "Used for intelligent resume screening, document analysis, and multi-step reasoning pipelines.",
    color: "#d97706",
    tags: ["Claude Sonnet", "Tool Use", "Agents"],
    icon: "A",
    bg: "bg-amber-600",
  },
  {
    name: "OpenAI GPT-4o",
    desc: "Powers multi-utility chatbot with function calling, knowledge retrieval, and automated scheduling.",
    color: "#10a37f",
    tags: ["GPT-4o", "Function Calling", "Embeddings"],
    icon: "G",
    bg: "bg-emerald-600",
  },
  {
    name: "Microsoft Copilot Studio",
    desc: "Built enterprise AI agents with no-code flows, Power Automate integration, and Teams connectivity.",
    color: "#0078d4",
    tags: ["Copilot Studio", "Power Automate", "Teams"],
    icon: "M",
    bg: "bg-blue-600",
  },
  {
    name: "LangChain / LangGraph",
    desc: "Orchestrates complex multi-agent workflows, prompt chains, and RAG pipelines for production AI systems.",
    color: "#6366f1",
    tags: ["LangChain", "RAG", "Orchestration"],
    icon: "L",
    bg: "bg-indigo-600",
  },
  {
    name: "Dataiku",
    desc: "Designs end-to-end data science pipelines with visual workflows, automated ML, and BI reporting.",
    color: "#f59e0b",
    tags: ["AutoML", "Data Pipelines", "Analytics"],
    icon: "D",
    bg: "bg-yellow-600",
  },
  {
    name: "Claude Code",
    desc: "Leverages AI-powered coding assistant for accelerated development, code review, and automated refactoring.",
    color: "#a855f7",
    tags: ["AI Coding", "Code Review", "Automation"],
    icon: "CC",
    bg: "bg-purple-600",
  },
];

export default function AIPlatforms() {
  return (
    <SectionWrapper id="ai-platforms">
      <SectionTitle
        title="AI Tools & Platforms"
        subtitle="Real integrations with leading AI platforms and APIs I build with daily"
      />

      {/* Platform cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
        {platforms.map((p, i) => (
          <motion.div
            key={p.name}
            className="glass-card rounded-2xl p-6 neon-border-hover group relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -4 }}
          >
            {/* Glow bg */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{ background: `radial-gradient(circle at 20% 20%, ${p.color}08, transparent 70%)` }}
            />

            <div className="flex items-center gap-3 mb-4">
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white ${p.bg}`}
                style={{ boxShadow: `0 0 16px ${p.color}30` }}
              >
                {p.icon}
              </div>
              <h3 className="font-semibold text-foreground text-sm">{p.name}</h3>
            </div>

            <p className="text-foreground/45 text-sm leading-relaxed mb-4">{p.desc}</p>

            <div className="flex flex-wrap gap-2">
              {p.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] px-2.5 py-1 rounded-full font-mono"
                  style={{
                    color: p.color,
                    backgroundColor: `${p.color}10`,
                    border: `1px solid ${p.color}20`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Live demos: Chat + Code side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <motion.p
            className="text-xs font-mono text-neon-cyan/50 uppercase tracking-widest mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            ↳ Live AI Chat Simulation
          </motion.p>
          <AIChatWindow />
        </div>

        <div>
          <motion.p
            className="text-xs font-mono text-neon-purple/50 uppercase tracking-widest mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            ↳ API Integration Snippets
          </motion.p>
          <AIApiSnippet />
        </div>
      </div>
    </SectionWrapper>
  );
}
