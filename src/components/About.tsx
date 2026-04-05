"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";

const highlights = [
  {
    title: "Full Stack Development",
    desc: "React, Next.js, TypeScript on the frontend. NestJS, Node.js, and REST APIs on the backend. End-to-end ownership from UI to deployment.",
  },
  {
    title: "AI Agent Engineering",
    desc: "Designed intelligent agents with Microsoft Copilot Studio, LLM integrations, prompt pipelines, and workflow automation via Power Automate.",
  },
  {
    title: "Data & Dashboards",
    desc: "Built real-time analytics dashboards with Grafana and MSSQL, and data engineering pipelines using Dataiku for business-critical reporting.",
  },
  {
    title: "Problem Solving",
    desc: "Strong foundation in data structures and algorithms. Comfortable with system design, microservices architecture, and scalable API patterns.",
  },
];

export default function About() {
  return (
    <SectionWrapper id="about">
      <SectionTitle title="About Me" />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
        {/* Bio */}
        <motion.div
          className="lg:col-span-2 space-y-5"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-foreground/70 text-base leading-relaxed">
            I&apos;m <span className="text-neon-cyan font-medium">Sathvika Jakkula</span> — a Software Engineer
            Trainee at Contenterra and a Full Stack Developer with a focus on AI-powered systems and data engineering.
          </p>
          <p className="text-foreground/55 text-sm leading-relaxed">
            I build production applications across the full stack, integrating AI agents and automated workflows to
            solve real enterprise problems — from resume screening pipelines to yield management systems and
            real-time analytics dashboards.
          </p>
          <p className="text-foreground/55 text-sm leading-relaxed">
            I enjoy working at the intersection of clean software engineering and applied AI, and I&apos;m always
            looking for opportunities to build systems that are both technically sound and practically useful.
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {["Open to opportunities", "Chennai, India"].map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1.5 rounded-full border border-neon-cyan/20 text-neon-cyan/60 font-mono"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Highlights */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              className="glass-card rounded-2xl p-6 neon-border-hover"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
            >
              <h3 className="text-foreground font-semibold mb-2 text-sm">{item.title}</h3>
              <p className="text-foreground/45 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
