"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";

const groups = [
  {
    label: "Frontend",
    color: "#00f0ff",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "ShadCN UI"],
  },
  {
    label: "Backend",
    color: "#a855f7",
    items: ["NestJS", "Node.js", "Express", "REST APIs", "Microservices"],
  },
  {
    label: "Databases",
    color: "#f472b6",
    items: ["MongoDB", "MSSQL"],
  },
  {
    label: "AI & Automation",
    color: "#10b981",
    items: ["Microsoft Copilot Studio", "Power Automate", "LLM Integrations", "Prompt Engineering", "Python"],
  },
  {
    label: "Data & Visualization",
    color: "#f59e0b",
    items: ["Grafana", "Dataiku", "Real-time Dashboards", "Data Pipelines"],
  },
  {
    label: "Tools & Practices",
    color: "#6366f1",
    items: ["Git", "Agile / Scrum", "System Design", "CI/CD"],
  },
];

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <SectionTitle
        title="Skills"
        subtitle="Technologies I work with across the stack"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((group, i) => (
          <motion.div
            key={group.label}
            className="glass-card rounded-2xl p-6 neon-border-hover"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            whileHover={{ y: -4 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: group.color, boxShadow: `0 0 8px ${group.color}50` }}
              />
              <h3 className="text-sm font-semibold text-foreground">{group.label}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="text-xs px-3 py-1.5 rounded-full border text-foreground/60 transition-colors hover:text-foreground/90"
                  style={{ borderColor: `${group.color}20` }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = `${group.color}50`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = `${group.color}20`;
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
