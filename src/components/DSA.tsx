"use client";

import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";
import SortingVisualizer from "./animations/SortingVisualizer";
import DSACodeSnippet from "./animations/DSACodeSnippet";

const patterns = [
  { name: "Sliding Window", desc: "Variable & fixed window over arrays/strings" },
  { name: "Two Pointers", desc: "In-place ops on sorted / partitioned arrays" },
  { name: "BFS / DFS", desc: "Graph & tree traversal, shortest path" },
  { name: "Dynamic Programming", desc: "Memoization, tabulation, optimal substructure" },
  { name: "Binary Search", desc: "Search on answer space, rotated arrays" },
  { name: "Backtracking", desc: "Combinations, permutations, constraint satisfaction" },
  { name: "Heap / Priority Queue", desc: "K-largest, merge K sorted, scheduling" },
  { name: "Trie", desc: "Prefix search, word dictionary, autocomplete" },
];

export default function DSA() {
  return (
    <SectionWrapper id="dsa">
      <SectionTitle
        title="Problem Solving"
        subtitle="Algorithms, data structures, and pattern recognition"
      />

      {/* Visualizer + Solutions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <div>
          <p className="text-xs font-mono text-neon-cyan/40 uppercase tracking-widest mb-4">
            Algorithm Visualizer
          </p>
          <SortingVisualizer />
        </div>

        <div>
          <p className="text-xs font-mono text-neon-purple/40 uppercase tracking-widest mb-4">
            Solutions
          </p>
          <DSACodeSnippet />
        </div>
      </div>

      {/* Patterns — clean grid, no fake % */}
      <div>
        <p className="text-xs font-mono text-foreground/30 uppercase tracking-widest mb-6">
          Patterns I apply
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {patterns.map((p, i) => (
            <motion.div
              key={p.name}
              className="glass-card rounded-xl p-4 neon-border-hover"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              whileHover={{ y: -3 }}
            >
              <p className="text-xs font-semibold text-foreground/75 mb-1.5">{p.name}</p>
              <p className="text-[10px] text-foreground/35 leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
