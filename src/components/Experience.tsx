"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";

const experiences = [
  {
    role: "Associate Software Engineer",
    company: "Contenterra",
    period: "Jun 2025 - Present",
    description:
      "Building full-stack applications, AI-powered agents, and real-time analytics dashboards. Working with React, NestJS, Microsoft Copilot Studio, and Grafana to deliver enterprise solutions.",
    highlights: [
      "Developed Yield Management System with Grafana + MSSQL",
      "Built AI Resume Screening & Panel Scheduling Agent",
      "Created Multi-Utility AI Chatbot Platform",
      "Designed RFP Dynamic Form Builder",
      "Engineered AI Agents using Copilot Studio + Power Automate",
    ],
    color: "#00f0ff",
  },
  {
    role: "Software Engineer Intern",
    company: "Contenterra",
    period: "Jan 2025 - Jun 2025",
    description:
      "Internship focused on learning modern engineering practices and AI tooling. Gained hands-on exposure to the full product development cycle — from design to deployment — with a strong emphasis on building quickly and intelligently.",
    highlights: [
      "Learned how MCP (Model Context Protocol) works and its role in AI agent communication",
      "Picked up Figma for UI design and translating designs into responsive React components",
      "Used AI coding tools to build and iterate on features faster without sacrificing quality",
      "Explored fundamentals of Machine Learning — model types, training concepts, and evaluation",
      "Strengthened problem-solving skills through real tickets, debugging, and code reviews",
    ],
    color: "#a855f7",
  },
  {
    role: "Full Stack Developer Intern",
    company: "Syslabs",
    period: "Previous",
    description:
      "Contributed to full-stack web development projects, gaining hands-on experience with modern frameworks, REST API design, and database management.",
    highlights: [
      "Built responsive web applications with React",
      "Developed RESTful APIs with Node.js and Express",
      "Worked with MongoDB and SQL databases",
      "Participated in agile development workflows",
    ],
    color: "#a855f7",
  },
];

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <SectionTitle
        title="Experience"
        subtitle="My professional journey in software engineering and AI"
      />

      <div className="relative max-w-3xl mx-auto">
        {/* Timeline line */}
        <div
          className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
          style={{
            background:
              "linear-gradient(to bottom, transparent, #00f0ff40, #a855f740, transparent)",
          }}
        />

        {experiences.map((exp, i) => (
          <motion.div
            key={`${exp.company}-${i}`}
            className={`relative flex flex-col md:flex-row gap-8 mb-16 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Timeline dot */}
            <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 z-10 bg-background"
              style={{ borderColor: exp.color, boxShadow: `0 0 12px ${exp.color}40` }}
            />

            {/* Content */}
            <div className={`flex-1 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"} pl-8 md:pl-0`}>
              <motion.div
                className="glass-card rounded-2xl p-6 neon-border-hover"
                whileHover={{ y: -3 }}
              >
                <span
                  className="text-xs font-mono tracking-wider uppercase mb-2 block"
                  style={{ color: exp.color }}
                >
                  {exp.period}
                </span>
                <h3 className="text-xl font-bold text-foreground mb-1">{exp.role}</h3>
                <p className="text-neon-cyan/70 font-medium mb-3">{exp.company}</p>
                <p className="text-foreground/50 text-sm mb-4 leading-relaxed">{exp.description}</p>
                <ul className={`space-y-2 ${i % 2 === 0 ? "md:text-right" : ""}`}>
                  {exp.highlights.map((h) => (
                    <li key={h} className="text-foreground/40 text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: exp.color }} />
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Spacer for alternating layout */}
            <div className="hidden md:block flex-1" />
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
