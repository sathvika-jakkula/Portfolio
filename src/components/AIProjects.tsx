"use client";

import { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";
import NeuralNetwork from "./animations/NeuralNetwork";

const aiProjects = [
  {
    title: "AI Resume Screening & Panel Scheduling Agent",
    description:
      "Intelligent agent that automates resume parsing, candidate evaluation using AI, and automatically schedules interview panels based on availability and expertise matching.",
    tags: ["AI Agent", "LLM", "Automation", "NLP"],
    color: "#00f0ff",
    icon: "🤖",
  },
  {
    title: "Multi-Utility AI Chatbot Platform",
    description:
      "A versatile chatbot platform powered by LLM integrations, capable of handling multiple domains including customer support, internal tooling, and knowledge management.",
    tags: ["Chatbot", "LLM", "Multi-domain", "NestJS"],
    color: "#a855f7",
    icon: "💬",
  },
  {
    title: "AI Agent — Microsoft Copilot Studio + Power Automate",
    description:
      "Enterprise AI agent built on Microsoft Copilot Studio with Power Automate orchestration for complex workflow automation, decision-making, and task delegation.",
    tags: ["Copilot Studio", "Power Automate", "Enterprise AI", "Orchestration"],
    color: "#10b981",
    icon: "⚙️",
  },
  {
    title: "Data-driven Analytics Workflows — Dataiku",
    description:
      "End-to-end data engineering and analytics workflows built with Dataiku, enabling automated data pipelines, ML model deployment, and business intelligence reporting.",
    tags: ["Dataiku", "Data Engineering", "ML", "Analytics"],
    color: "#f59e0b",
    icon: "📈",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof aiProjects)[0];
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-150, 150], [8, -8]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-150, 150], [-8, 8]), {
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
      className="glass-card rounded-2xl p-8 neon-border-hover relative overflow-hidden group"
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
    >
      {/* Glow effect */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${project.color}08, transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        <span className="text-4xl mb-4 block">{project.icon}</span>
        <h3 className="text-xl font-bold text-foreground mb-3">{project.title}</h3>
        <p className="text-foreground/50 text-sm leading-relaxed mb-6">{project.description}</p>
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

export default function AIProjects() {
  return (
    <SectionWrapper id="projects">
      <SectionTitle
        title="AI Projects"
        subtitle="Intelligent systems and AI-powered solutions I've built"
      />

      {/* Neural network — visual context for AI section */}
      <div className="mb-12">
        <NeuralNetwork />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {aiProjects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </SectionWrapper>
  );
}
