"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative py-12 px-4 border-t border-glass-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-2xl font-bold gradient-text">Sathvika Jakkula</span>
            <p className="text-foreground/40 text-sm mt-1">
              Software Engineer &bull; AI Agent Builder &bull; Full Stack Developer
            </p>
          </motion.div>

          <motion.div
            className="flex items-center gap-6"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {[
              { label: "About", href: "#about" },
              { label: "Projects", href: "#projects" },
              { label: "Skills", href: "#skills" },
              { label: "Contact", href: "#contact" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-foreground/40 hover:text-neon-cyan text-sm transition-colors"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          className="mt-8 pt-6 border-t border-glass-border text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-foreground/30 text-sm">
            &copy; {new Date().getFullYear()} Sathvika Jakkula. Crafted with passion and precision.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
