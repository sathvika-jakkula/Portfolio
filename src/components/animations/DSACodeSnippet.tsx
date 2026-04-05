"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const problems = [
  {
    title: "Two Sum",
    difficulty: "Easy",
    diffColor: "#10b981",
    tag: "HashMap",
    lang: "TypeScript",
    description: "Find two indices such that they add up to target.",
    code: `function twoSum(nums: number[], target: number): number[] {
  const map = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];

    if (map.has(complement)) {
      return [map.get(complement)!, i];
    }

    map.set(nums[i], i);
  }

  return [];
}

// Time:  O(n)
// Space: O(n)`,
  },
  {
    title: "Longest Substring Without Repeating",
    difficulty: "Medium",
    diffColor: "#f59e0b",
    tag: "Sliding Window",
    lang: "TypeScript",
    description: "Find the length of the longest substring without repeating characters.",
    code: `function lengthOfLongestSubstring(s: string): number {
  const seen = new Map<string, number>();
  let left = 0;
  let maxLen = 0;

  for (let right = 0; right < s.length; right++) {
    const char = s[right];

    if (seen.has(char) && seen.get(char)! >= left) {
      left = seen.get(char)! + 1;
    }

    seen.set(char, right);
    maxLen = Math.max(maxLen, right - left + 1);
  }

  return maxLen;
}

// Time:  O(n)
// Space: O(min(n, m)) — m = charset`,
  },
  {
    title: "Binary Tree Level Order",
    difficulty: "Medium",
    diffColor: "#f59e0b",
    tag: "BFS / Queue",
    lang: "TypeScript",
    description: "Return the level order traversal of a binary tree.",
    code: `function levelOrder(root: TreeNode | null): number[][] {
  if (!root) return [];

  const result: number[][] = [];
  const queue: TreeNode[] = [root];

  while (queue.length > 0) {
    const levelSize = queue.length;
    const level: number[] = [];

    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift()!;
      level.push(node.val);

      if (node.left)  queue.push(node.left);
      if (node.right) queue.push(node.right);
    }

    result.push(level);
  }

  return result;
}

// Time:  O(n)
// Space: O(n)`,
  },
  {
    title: "Merge K Sorted Lists",
    difficulty: "Hard",
    diffColor: "#ef4444",
    tag: "Heap / Divide & Conquer",
    lang: "TypeScript",
    description: "Merge k sorted linked lists and return it as one sorted list.",
    code: `function mergeKLists(lists: Array<ListNode | null>): ListNode | null {
  if (!lists.length) return null;

  // Divide and conquer approach
  function mergeTwoLists(l1: ListNode | null, l2: ListNode | null) {
    const dummy = new ListNode(0);
    let curr = dummy;

    while (l1 && l2) {
      if (l1.val <= l2.val) { curr.next = l1; l1 = l1.next; }
      else                  { curr.next = l2; l2 = l2.next; }
      curr = curr.next;
    }

    curr.next = l1 ?? l2;
    return dummy.next;
  }

  while (lists.length > 1) {
    const merged: Array<ListNode | null> = [];
    for (let i = 0; i < lists.length; i += 2) {
      merged.push(mergeTwoLists(lists[i], lists[i + 1] ?? null));
    }
    lists = merged;
  }

  return lists[0];
}

// Time:  O(n log k)
// Space: O(1)`,
  },
  {
    title: "Word Search II",
    difficulty: "Hard",
    diffColor: "#ef4444",
    tag: "Trie + DFS Backtracking",
    lang: "TypeScript",
    description: "Find all words in a board using a Trie for efficient lookup.",
    code: `function findWords(board: string[][], words: string[]): string[] {
  // Build Trie
  const trie: Record<string, any> = {};
  for (const word of words) {
    let node = trie;
    for (const ch of word) node = node[ch] ??= {};
    node['$'] = word;
  }

  const rows = board.length, cols = board[0].length;
  const result: string[] = [];

  function dfs(r: number, c: number, node: Record<string, any>) {
    const ch = board[r][c];
    const next = node[ch];
    if (!next) return;

    if (next['$']) { result.push(next['$']); delete next['$']; }

    board[r][c] = '#'; // mark visited
    for (const [dr, dc] of [[-1,0],[1,0],[0,-1],[0,1]]) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols)
        dfs(nr, nc, next);
    }
    board[r][c] = ch; // restore
  }

  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      dfs(r, c, trie);

  return result;
}`,
  },
];

export default function DSACodeSnippet() {
  const [active, setActive] = useState(0);
  const prob = problems[active];

  return (
    <motion.div
      className="glass-card rounded-2xl overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      style={{ borderColor: `${prob.diffColor}25`, borderWidth: 1 }}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-glass-border bg-white/[0.02]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="text-xs text-foreground/30 font-mono ml-2">solutions.ts</span>
        <div className="ml-auto flex items-center gap-2">
          <span
            className="text-[10px] font-mono px-2 py-0.5 rounded-full"
            style={{ color: prob.diffColor, backgroundColor: `${prob.diffColor}15` }}
          >
            {prob.difficulty}
          </span>
        </div>
      </div>

      {/* Problem list */}
      <div className="border-b border-glass-border">
        {problems.map((p, i) => (
          <button
            key={p.title}
            onClick={() => setActive(i)}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-left transition-all hover:bg-white/[0.02]"
            style={{ borderLeft: i === active ? `2px solid ${p.diffColor}` : "2px solid transparent" }}
          >
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: p.diffColor }}
            />
            <span className={`text-[11px] font-mono flex-1 truncate ${i === active ? "text-foreground/80" : "text-foreground/30"}`}>
              {p.title}
            </span>
            <span
              className="text-[9px] px-2 py-0.5 rounded-full font-mono flex-shrink-0"
              style={{ color: p.diffColor, backgroundColor: `${p.diffColor}10` }}
            >
              {p.tag}
            </span>
          </button>
        ))}
      </div>

      {/* Code area */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          <div className="px-4 py-3 border-b border-glass-border bg-white/[0.01]">
            <p className="text-[11px] text-foreground/40">{prob.description}</p>
          </div>

          <div className="flex">
            {/* Line numbers */}
            <div className="py-4 px-3 border-r border-glass-border select-none">
              {prob.code.split("\n").map((_, i) => (
                <div key={i} className="text-[10px] text-foreground/15 font-mono leading-[1.7] text-right w-5">
                  {i + 1}
                </div>
              ))}
            </div>
            {/* Code */}
            <pre className="py-4 px-4 text-[11px] sm:text-[12px] font-mono leading-[1.7] overflow-x-auto flex-1">
              {prob.code.split("\n").map((line, i) => {
                const isComment = line.trim().startsWith("//");
                const keywords = /\b(function|const|let|return|if|for|while|of|new|null|true|false|delete)\b/g;
                const types = /\b(number|string|boolean|Array|Map|Record|void|null)\b/g;

                if (isComment) {
                  return <div key={i} className="text-foreground/25 italic">{line}</div>;
                }

                return (
                  <div key={i}>
                    <span
                      dangerouslySetInnerHTML={{
                        __html: line
                          .replace(/&/g, "&amp;")
                          .replace(/</g, "&lt;")
                          .replace(/>/g, "&gt;")
                          .replace(
                            /(".*?"|'.*?'|`.*?`)/g,
                            `<span style="color:#98c379">$1</span>`
                          )
                          .replace(
                            keywords,
                            `<span style="color:#c678dd">$1</span>`
                          )
                          .replace(
                            /\b(\d+)\b/g,
                            `<span style="color:#d19a66">$1</span>`
                          )
                          .replace(
                            types,
                            `<span style="color:#e5c07b">$1</span>`
                          ),
                      }}
                      className="text-foreground/60"
                    />
                  </div>
                );
              })}
            </pre>
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
