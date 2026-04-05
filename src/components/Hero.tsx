"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import FloatingIcons from "./animations/FloatingIcons";

const roles = [
  "Full Stack Developer",
  "AI Agent Builder",
  "Data & Dashboard Engineer",
  "Automation Architect",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (charIndex < currentRole.length) {
            setCharIndex(charIndex + 1);
          } else {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          if (charIndex > 0) {
            setCharIndex(charIndex - 1);
          } else {
            setIsDeleting(false);
            setRoleIndex((roleIndex + 1) % roles.length);
          }
        }
      },
      isDeleting ? 40 : 80
    );

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Floating tech icons */}
      <FloatingIcons />

      {/* Animated gradient orbs */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-[120px]"
        style={{ background: "radial-gradient(circle, #00f0ff, transparent)" }}
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -80, 60, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full opacity-15 blur-[100px]"
        style={{ background: "radial-gradient(circle, #a855f7, transparent)" }}
        animate={{
          x: [0, -80, 100, 0],
          y: [0, 100, -60, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full opacity-10 blur-[80px]"
        style={{ background: "radial-gradient(circle, #f472b6, transparent)" }}
        animate={{
          x: [50, -100, 80, 50],
          y: [-40, 80, -60, -40],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Orbiting rings */}
      <div className="absolute w-[500px] h-[500px] pointer-events-none">
        <motion.div
          className="absolute inset-0 border border-neon-cyan/5 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute -top-1.5 left-1/2 w-3 h-3 rounded-full bg-neon-cyan/30 blur-[2px]" />
        </motion.div>
        <motion.div
          className="absolute inset-8 border border-neon-purple/5 rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute top-1/2 -right-1.5 w-3 h-3 rounded-full bg-neon-purple/30 blur-[2px]" />
        </motion.div>
        <motion.div
          className="absolute inset-16 border border-neon-pink/5 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute -bottom-1.5 left-1/2 w-2 h-2 rounded-full bg-neon-pink/30 blur-[2px]" />
        </motion.div>
      </div>

      <div className="relative z-10 text-center max-w-4xl">
        <motion.p
          className="text-neon-cyan/70 text-sm sm:text-base font-mono tracking-widest uppercase mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          &gt; Welcome to my portfolio_
        </motion.p>

        <motion.h1
          className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Hi, I&apos;m{" "}
          <span className="gradient-text">Sathvika</span>
        </motion.h1>

        <motion.div
          className="h-12 sm:h-16 flex items-center justify-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <span className="text-xl sm:text-2xl lg:text-3xl text-foreground/70 font-light">
            {roles[roleIndex].substring(0, charIndex)}
            <span className="typing-cursor" />
          </span>
        </motion.div>

        <motion.p
          className="text-foreground/50 text-lg sm:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          Building intelligent systems, dashboards, and AI-powered automation
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <motion.a
            href="#projects"
            className="group relative px-8 py-4 rounded-xl font-medium text-background overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-neon-purple" />
            <div className="absolute inset-0 bg-gradient-to-r from-neon-purple to-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10">View My Work</span>
          </motion.a>

          <motion.a
            href="#contact"
            className="px-8 py-4 rounded-xl font-medium border border-neon-cyan/30 text-neon-cyan hover:bg-neon-cyan/10 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get in Touch
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-foreground/20 flex justify-center pt-2">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-neon-cyan"
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
