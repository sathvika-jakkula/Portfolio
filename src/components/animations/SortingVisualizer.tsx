"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ALGORITHMS = ["Bubble Sort", "Merge Sort", "Quick Sort", "Heap Sort"] as const;
type Algo = (typeof ALGORITHMS)[number];

function generateArray(n = 20) {
  return Array.from({ length: n }, () => Math.floor(Math.random() * 80) + 10);
}

// Returns frames of array states for each algorithm
function bubbleSortFrames(arr: number[]) {
  const frames: { arr: number[]; highlighted: number[]; sorted: number[] }[] = [];
  const a = [...arr];
  const sortedSet: number[] = [];
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      frames.push({ arr: [...a], highlighted: [j, j + 1], sorted: [...sortedSet] });
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        frames.push({ arr: [...a], highlighted: [j, j + 1], sorted: [...sortedSet] });
      }
    }
    sortedSet.push(a.length - 1 - i);
  }
  sortedSet.push(0);
  frames.push({ arr: [...a], highlighted: [], sorted: [...sortedSet] });
  return frames;
}

function mergeSortFrames(arr: number[]) {
  const frames: { arr: number[]; highlighted: number[]; sorted: number[] }[] = [];
  const a = [...arr];

  function mergeSort(array: number[], left: number, right: number) {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    mergeSort(array, left, mid);
    mergeSort(array, mid + 1, right);
    merge(array, left, mid, right);
  }

  function merge(array: number[], left: number, mid: number, right: number) {
    const L = array.slice(left, mid + 1);
    const R = array.slice(mid + 1, right + 1);
    let i = 0, j = 0, k = left;
    while (i < L.length && j < R.length) {
      frames.push({ arr: [...array], highlighted: [k, left + i, mid + 1 + j], sorted: [] });
      if (L[i] <= R[j]) { array[k++] = L[i++]; }
      else { array[k++] = R[j++]; }
    }
    while (i < L.length) { array[k++] = L[i++]; }
    while (j < R.length) { array[k++] = R[j++]; }
    frames.push({ arr: [...array], highlighted: Array.from({ length: right - left + 1 }, (_, x) => left + x), sorted: [] });
  }

  mergeSort(a, 0, a.length - 1);
  frames.push({ arr: [...a], highlighted: [], sorted: Array.from({ length: a.length }, (_, i) => i) });
  return frames;
}

function quickSortFrames(arr: number[]) {
  const frames: { arr: number[]; highlighted: number[]; sorted: number[] }[] = [];
  const a = [...arr];
  const sortedSet: number[] = [];

  function quickSort(array: number[], low: number, high: number) {
    if (low < high) {
      const pi = partition(array, low, high);
      sortedSet.push(pi);
      quickSort(array, low, pi - 1);
      quickSort(array, pi + 1, high);
    }
  }

  function partition(array: number[], low: number, high: number) {
    const pivot = array[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      frames.push({ arr: [...array], highlighted: [j, high], sorted: [...sortedSet] });
      if (array[j] < pivot) {
        i++;
        [array[i], array[j]] = [array[j], array[i]];
        frames.push({ arr: [...array], highlighted: [i, j], sorted: [...sortedSet] });
      }
    }
    [array[i + 1], array[high]] = [array[high], array[i + 1]];
    frames.push({ arr: [...array], highlighted: [i + 1], sorted: [...sortedSet] });
    return i + 1;
  }

  quickSort(a, 0, a.length - 1);
  frames.push({ arr: [...a], highlighted: [], sorted: Array.from({ length: a.length }, (_, i) => i) });
  return frames;
}

function heapSortFrames(arr: number[]) {
  const frames: { arr: number[]; highlighted: number[]; sorted: number[] }[] = [];
  const a = [...arr];
  const sortedSet: number[] = [];

  function heapify(array: number[], n: number, i: number) {
    let largest = i;
    const l = 2 * i + 1;
    const r = 2 * i + 2;
    if (l < n && array[l] > array[largest]) largest = l;
    if (r < n && array[r] > array[largest]) largest = r;
    if (largest !== i) {
      frames.push({ arr: [...array], highlighted: [i, largest], sorted: [...sortedSet] });
      [array[i], array[largest]] = [array[largest], array[i]];
      heapify(array, n, largest);
    }
  }

  const n = a.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(a, n, i);
  for (let i = n - 1; i > 0; i--) {
    [a[0], a[i]] = [a[i], a[0]];
    sortedSet.push(i);
    frames.push({ arr: [...a], highlighted: [0, i], sorted: [...sortedSet] });
    heapify(a, i, 0);
  }
  sortedSet.push(0);
  frames.push({ arr: [...a], highlighted: [], sorted: [...sortedSet] });
  return frames;
}

const algoFrames: Record<Algo, (arr: number[]) => { arr: number[]; highlighted: number[]; sorted: number[] }[]> = {
  "Bubble Sort": bubbleSortFrames,
  "Merge Sort": mergeSortFrames,
  "Quick Sort": quickSortFrames,
  "Heap Sort": heapSortFrames,
};

const algoColors: Record<Algo, string> = {
  "Bubble Sort": "#00f0ff",
  "Merge Sort": "#a855f7",
  "Quick Sort": "#f59e0b",
  "Heap Sort": "#10b981",
};

const algoComplexity: Record<Algo, { time: string; space: string; best: string }> = {
  "Bubble Sort": { time: "O(n²)", space: "O(1)", best: "O(n)" },
  "Merge Sort": { time: "O(n log n)", space: "O(n)", best: "O(n log n)" },
  "Quick Sort": { time: "O(n log n)", space: "O(log n)", best: "O(n log n)" },
  "Heap Sort": { time: "O(n log n)", space: "O(1)", best: "O(n log n)" },
};

export default function SortingVisualizer() {
  const [algo, setAlgo] = useState<Algo>("Quick Sort");
  const [baseArr] = useState(() => generateArray(28));
  const [frames, setFrames] = useState<{ arr: number[]; highlighted: number[]; sorted: number[] }[]>([]);
  const [frameIdx, setFrameIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const f = algoFrames[algo](baseArr);
    setFrames(f);
    setFrameIdx(0);
    setRunning(false);
  }, [algo, baseArr]);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setFrameIdx((prev) => {
          if (prev >= frames.length - 1) {
            setRunning(false);
            return prev;
          }
          return prev + 1;
        });
      }, 40);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, frames.length]);

  const current = frames[frameIdx] ?? { arr: baseArr, highlighted: [], sorted: [] };
  const color = algoColors[algo];
  const complexity = algoComplexity[algo];
  const progress = frames.length > 1 ? (frameIdx / (frames.length - 1)) * 100 : 0;
  const isDone = frameIdx >= frames.length - 1 && frames.length > 1;

  return (
    <motion.div
      className="glass-card rounded-2xl overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={{ borderColor: `${color}25`, borderWidth: 1 }}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-glass-border bg-white/[0.02]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="text-xs text-foreground/30 font-mono ml-2">sorting-visualizer</span>
        <div className="ml-auto flex items-center gap-2">
          <AnimatePresence mode="wait">
            {isDone && (
              <motion.span
                className="text-[10px] font-mono text-green-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                ✓ Sorted
              </motion.span>
            )}
          </AnimatePresence>
          <span className="text-[10px] font-mono text-foreground/20">
            {frameIdx}/{frames.length - 1} ops
          </span>
        </div>
      </div>

      {/* Algorithm tabs */}
      <div className="flex border-b border-glass-border overflow-x-auto">
        {ALGORITHMS.map((a) => (
          <button
            key={a}
            onClick={() => setAlgo(a)}
            className="px-4 py-2 text-[11px] font-mono whitespace-nowrap transition-all"
            style={{
              color: a === algo ? algoColors[a] : "rgba(255,255,255,0.2)",
              borderBottom: a === algo ? `2px solid ${algoColors[a]}` : "2px solid transparent",
              background: a === algo ? `${algoColors[a]}08` : "transparent",
            }}
          >
            {a}
          </button>
        ))}
      </div>

      {/* Progress bar */}
      <div className="h-[2px] bg-white/5">
        <motion.div
          className="h-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}80)`, width: `${progress}%` }}
          transition={{ duration: 0.05 }}
        />
      </div>

      {/* Bars */}
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-end gap-[2px] h-[120px]">
          {current.arr.map((val, i) => {
            const isHighlighted = current.highlighted.includes(i);
            const isSorted = current.sorted.includes(i);
            return (
              <div
                key={i}
                className="flex-1 rounded-t-sm transition-all duration-[35ms]"
                style={{
                  height: `${val}%`,
                  backgroundColor: isSorted
                    ? "#10b981"
                    : isHighlighted
                    ? color
                    : `${color}30`,
                  boxShadow: isHighlighted ? `0 0 8px ${color}60` : isSorted ? "0 0 6px #10b98150" : "none",
                }}
              />
            );
          })}
        </div>
        {/* X-axis */}
        <div className="h-[1px] bg-white/5 mt-1" />
      </div>

      {/* Complexity info */}
      <div className="px-4 pb-4 grid grid-cols-3 gap-3">
        {[
          { label: "Avg Time", val: complexity.time },
          { label: "Best Case", val: complexity.best },
          { label: "Space", val: complexity.space },
        ].map((c) => (
          <div key={c.label} className="rounded-lg border border-glass-border px-3 py-2 bg-white/[0.02] text-center">
            <p className="text-[9px] text-foreground/25 uppercase tracking-wider">{c.label}</p>
            <p className="text-sm font-mono mt-0.5" style={{ color }}>{c.val}</p>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="px-4 pb-4 flex items-center gap-3">
        <motion.button
          onClick={() => {
            if (isDone || frameIdx === 0) {
              setFrameIdx(0);
              setTimeout(() => setRunning(true), 50);
            } else {
              setRunning(!running);
            }
          }}
          className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-mono text-background font-medium"
          style={{ background: color }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          {running ? (
            <>
              <span className="w-2 h-2 rounded-sm bg-background/80" />
              Pause
            </>
          ) : isDone ? (
            <>↺ Replay</>
          ) : frameIdx === 0 ? (
            <>▶ Run</>
          ) : (
            <>▶ Resume</>
          )}
        </motion.button>

        <motion.button
          onClick={() => { setFrameIdx(0); setRunning(false); }}
          className="px-4 py-2 rounded-xl text-xs font-mono border border-glass-border text-foreground/40 hover:text-foreground/70 transition-colors"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          Reset
        </motion.button>

        <input
          type="range"
          min={0}
          max={frames.length - 1}
          value={frameIdx}
          onChange={(e) => { setRunning(false); setFrameIdx(Number(e.target.value)); }}
          className="flex-1 accent-current h-1"
          style={{ accentColor: color }}
        />
      </div>
    </motion.div>
  );
}
