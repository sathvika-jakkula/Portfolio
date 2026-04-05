"use client";

import { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";

const dataProjects = [
  {
    title: "Yield Management System",
    description:
      "Real-time yield analytics and monitoring system with interactive Grafana dashboards connected to MSSQL data sources. Enables data-driven decisions with live KPI tracking and automated alerting.",
    tags: ["Grafana", "MSSQL", "Real-time", "Analytics"],
    color: "#ef4444",
    icon: "📊",
  },
  {
    title: "Real-time Expense Tracking Application",
    description:
      "Full-stack expense tracking application with real-time data synchronization, interactive charts, category analytics, and budget forecasting powered by live dashboard updates.",
    tags: ["React", "Real-time", "Charts", "MongoDB"],
    color: "#3b82f6",
    icon: "💰",
  },
  {
    title: "RFP Dynamic Form Builder",
    description:
      "Intelligent form builder for RFP processes with dynamic field generation, conditional logic, template management, and data export capabilities for streamlined procurement workflows.",
    tags: ["Dynamic Forms", "NestJS", "TypeScript", "Workflow"],
    color: "#8b5cf6",
    icon: "📝",
  },
];

function DataCard({
  project,
  index,
}: {
  project: (typeof dataProjects)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-150, 150], [6, -6]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-150, 150], [-6, 6]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMouse = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      className="glass-card rounded-2xl overflow-hidden neon-border-hover group"
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
    >
      {/* Visual header */}
      <div
        className="h-48 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${project.color}15, ${project.color}05)`,
        }}
      >
        <div className="absolute inset-0 grid-bg" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            className="text-7xl"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            {project.icon}
          </motion.span>
        </div>
        {/* Decorative dots */}
        <div className="absolute top-4 left-4 flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-3">{project.title}</h3>
        <p className="text-foreground/50 text-sm leading-relaxed mb-5">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full font-mono"
              style={{
                color: project.color,
                backgroundColor: `${project.color}10`,
                border: `1px solid ${project.color}25`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function DataProjects() {
  return (
    <SectionWrapper id="data-projects">
      <SectionTitle
        title="Data & Dashboard Projects"
        subtitle="Real-time analytics, visualization, and data-driven solutions"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {dataProjects.map((project, i) => (
          <DataCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </SectionWrapper>
  );
}
