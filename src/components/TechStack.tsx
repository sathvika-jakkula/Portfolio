"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";

const categories = [
  {
    name: "Frontend",
    color: "#00f0ff",
    techs: ["React", "Next.js", "TypeScript", "Tailwind CSS", "ShadCN UI"],
  },
  {
    name: "Backend",
    color: "#a855f7",
    techs: ["NestJS", "Node.js", "Express", "REST APIs", "Microservices"],
  },
  {
    name: "Databases",
    color: "#f472b6",
    techs: ["MongoDB", "MSSQL"],
  },
  {
    name: "AI & LLM",
    color: "#10b981",
    techs: ["Python", "LLM Integrations", "Prompt Engineering", "AI Resume Screening", "AI Scheduling Agents"],
  },
  {
    name: "Data Engineering",
    color: "#f59e0b",
    techs: ["Dataiku", "Data Analytics", "Data Pipelines"],
  },
  {
    name: "Automation & Orchestration",
    color: "#6366f1",
    techs: ["Microsoft Copilot Studio", "Power Automate", "Workflow Orchestration", "AI Agents"],
  },
  {
    name: "Visualization",
    color: "#ef4444",
    techs: ["Grafana Dashboards", "Realtime Dashboards", "Data-driven Analytics"],
  },
];

const allTechs = categories.flatMap((c) => c.techs);

export default function TechStack() {
  return (
    <SectionWrapper id="techstack">
      <SectionTitle
        title="Tech Stack"
        subtitle="Technologies and tools I work with to build intelligent systems"
      />

      {/* Marquee */}
      <div className="relative mb-16 overflow-hidden py-4">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex animate-marquee whitespace-nowrap">
          {[...allTechs, ...allTechs].map((tech, i) => (
            <span
              key={`${tech}-${i}`}
              className="mx-6 text-foreground/30 text-sm font-mono tracking-wider uppercase"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Category grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.name}
            className="glass-card rounded-2xl p-6 neon-border-hover group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: cat.color, boxShadow: `0 0 12px ${cat.color}40` }}
              />
              <h3 className="font-semibold text-foreground">{cat.name}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {cat.techs.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-3 py-1.5 rounded-full border border-glass-border text-foreground/60 hover:text-foreground hover:border-opacity-30 transition-all cursor-default"
                  style={{
                    borderColor: `${cat.color}20`,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${cat.color}60`;
                    e.currentTarget.style.boxShadow = `0 0 12px ${cat.color}15`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = `${cat.color}20`;
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
