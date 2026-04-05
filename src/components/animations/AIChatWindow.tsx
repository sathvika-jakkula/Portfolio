"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const conversations = [
  {
    model: "Claude Sonnet",
    provider: "Anthropic",
    color: "#d97706",
    accent: "#f59e0b",
    avatar: "A",
    avatarBg: "bg-amber-600",
    exchanges: [
      {
        user: "Help me build an AI agent that screens resumes and schedules interviews.",
        assistant:
          "I'll design a multi-step agent pipeline for you. Here's the architecture:\n\n1. **Resume Parser** — extract skills, experience, education\n2. **Scoring Engine** — match against JD using embeddings\n3. **Scheduler Agent** — check calendar availability & send invites\n\nShall I generate the NestJS service code?",
      },
      {
        user: "Yes, generate the resume screening service.",
        assistant:
          "```typescript\n@Injectable()\nexport class ResumeScreeningService {\n  async analyze(resume: Buffer, jd: string) {\n    const parsed = await this.parser.extract(resume);\n    const score = await this.llm.score(parsed, jd);\n    if (score > 0.75) {\n      await this.scheduler.bookInterview(parsed.email);\n    }\n    return { score, status: 'processed' };\n  }\n}```",
      },
    ],
  },
  {
    model: "GPT-4o",
    provider: "OpenAI",
    color: "#10a37f",
    accent: "#34d399",
    avatar: "G",
    avatarBg: "bg-emerald-600",
    exchanges: [
      {
        user: "Create a prompt engineering pipeline for document classification.",
        assistant:
          "Here's an optimized prompt chain for document classification:\n\n**Step 1 — Zero-shot classification:**\n`Classify this document into: [Invoice, Contract, Report, Other]. Document: {text}`\n\n**Step 2 — Confidence scoring:**\nAppend: `Rate your confidence 0-100 and explain.`\n\n**Step 3 — Fallback routing:**\nIf confidence < 70, escalate to human review queue.",
      },
      {
        user: "How do I call the OpenAI API for this?",
        assistant:
          "```python\nfrom openai import OpenAI\n\nclient = OpenAI(api_key=os.environ['OPENAI_API_KEY'])\n\nresponse = client.chat.completions.create(\n    model='gpt-4o',\n    messages=[\n        {'role': 'system', 'content': CLASSIFIER_PROMPT},\n        {'role': 'user', 'content': document_text}\n    ],\n    temperature=0.1\n)\nresult = response.choices[0].message.content```",
      },
    ],
  },
  {
    model: "Copilot Studio",
    provider: "Microsoft",
    color: "#0078d4",
    accent: "#60a5fa",
    avatar: "C",
    avatarBg: "bg-blue-600",
    exchanges: [
      {
        user: "Build a Power Automate flow that triggers when a new resume is uploaded.",
        assistant:
          "I've designed the Power Automate flow:\n\n**Trigger:** SharePoint — When file is created\n**Actions:**\n→ Parse PDF with AI Builder\n→ Call Azure OpenAI for scoring\n→ Update SharePoint list with result\n→ If score ≥ 80 → Send Teams notification\n→ Create calendar invite via Outlook connector\n\nFlow is ready to activate in Copilot Studio!",
      },
      {
        user: "Can you integrate this with the AI scheduling agent?",
        assistant:
          "Absolutely! Connecting the flow to the AI Scheduling Agent:\n\n```\nHTTP Action → POST /api/agents/schedule\n{\n  \"candidateEmail\": @{body('Parse_PDF')?['email']},\n  \"score\": @{outputs('AI_Score')},\n  \"preferredSlots\": @{body('Get_Availability')}\n}\n```\n\nThe agent will auto-negotiate times and confirm via email. ✓",
      },
    ],
  },
];

function CodeBlock({ text }: { text: string }) {
  const lines = text.split("\n");
  const isCode = text.includes("```");
  if (!isCode) return <span>{text}</span>;

  const parts = text.split("```");
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 1) {
          const codeLines = part.replace(/^(typescript|python|)\n/, "").split("\n");
          return (
            <div key={i} className="mt-2 mb-1 rounded-lg overflow-hidden bg-black/40 border border-white/10">
              <div className="flex items-center gap-1.5 px-3 py-1.5 border-b border-white/10 bg-white/5">
                <div className="w-2 h-2 rounded-full bg-red-400/60" />
                <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
                <div className="w-2 h-2 rounded-full bg-green-400/60" />
                <span className="text-[9px] text-foreground/20 font-mono ml-1">
                  {part.match(/^(typescript|python)/) ? part.match(/^(typescript|python)/)?.[1] : "code"}
                </span>
              </div>
              <pre className="p-3 text-[10px] sm:text-[11px] font-mono text-foreground/70 overflow-x-auto leading-relaxed">
                {codeLines.join("\n")}
              </pre>
            </div>
          );
        }
        if (part.trim()) {
          return <span key={i}>{part}</span>;
        }
        return null;
      })}
    </>
  );
}

function TypingText({ text, delay = 0, onDone }: { text: string; delay?: number; onDone?: () => void }) {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    setVisible(0);
    let i = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        i++;
        setVisible(i);
        if (i >= text.length) {
          clearInterval(interval);
          onDone?.();
        }
      }, 12);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span className="whitespace-pre-wrap">
      <CodeBlock text={text.substring(0, visible)} />
      {visible < text.length && (
        <motion.span
          className="inline-block w-[6px] h-[13px] bg-current opacity-70 ml-[1px] align-middle"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
        />
      )}
    </span>
  );
}

export default function AIChatWindow() {
  const [convIdx, setConvIdx] = useState(0);
  const [exchangeIdx, setExchangeIdx] = useState(0);
  const [phase, setPhase] = useState<"user" | "assistant" | "waiting">("user");

  const conv = conversations[convIdx];
  const exchange = conv.exchanges[exchangeIdx];

  // Advance state machine
  const advance = () => {
    if (phase === "user") {
      setPhase("assistant");
    } else if (phase === "assistant") {
      setPhase("waiting");
      setTimeout(() => {
        if (exchangeIdx + 1 < conv.exchanges.length) {
          setExchangeIdx(exchangeIdx + 1);
          setPhase("user");
        } else {
          setTimeout(() => {
            setConvIdx((convIdx + 1) % conversations.length);
            setExchangeIdx(0);
            setPhase("user");
          }, 2000);
        }
      }, 1200);
    }
  };

  // Reset when conversation changes
  useEffect(() => {
    setPhase("user");
  }, [convIdx]);

  const shownExchanges = conv.exchanges.slice(0, exchangeIdx);

  return (
    <motion.div
      className="glass-card rounded-2xl overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={{ borderColor: `${conv.color}25`, borderWidth: 1 }}
    >
      {/* Title bar */}
      <div
        className="flex items-center gap-3 px-4 py-3 border-b border-glass-border"
        style={{ background: `${conv.color}08` }}
      >
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex items-center gap-2 ml-2">
          <div
            className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white ${conv.avatarBg}`}
          >
            {conv.avatar}
          </div>
          <div>
            <span className="text-xs font-semibold text-foreground/80">{conv.model}</span>
            <span className="text-[10px] text-foreground/30 ml-2 font-mono">{conv.provider}</span>
          </div>
        </div>
        <motion.div
          className="ml-auto flex items-center gap-1.5 text-[10px] font-mono"
          style={{ color: conv.accent }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: conv.accent }} />
          Active
        </motion.div>
      </div>

      {/* Model tabs */}
      <div className="flex border-b border-glass-border overflow-x-auto">
        {conversations.map((c, i) => (
          <button
            key={c.model}
            className="px-4 py-2 text-[11px] font-mono whitespace-nowrap transition-colors flex items-center gap-1.5"
            style={{
              color: i === convIdx ? c.color : "rgba(255,255,255,0.2)",
              borderBottom: i === convIdx ? `2px solid ${c.color}` : "2px solid transparent",
              background: i === convIdx ? `${c.color}08` : "transparent",
            }}
            onClick={() => { setConvIdx(i); setExchangeIdx(0); setPhase("user"); }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: c.color }}
            />
            {c.model}
          </button>
        ))}
      </div>

      {/* Chat area */}
      <div className="p-5 space-y-4 min-h-[340px] max-h-[400px] overflow-y-auto">
        {/* Previous exchanges */}
        {shownExchanges.map((ex, i) => (
          <div key={i} className="space-y-3">
            <div className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-tr-sm px-4 py-2.5 text-xs bg-white/5 text-foreground/70">
                {ex.user}
              </div>
            </div>
            <div className="flex gap-2.5">
              <div
                className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-white mt-1 ${conv.avatarBg}`}
              >
                {conv.avatar}
              </div>
              <div
                className="max-w-[88%] rounded-2xl rounded-tl-sm px-4 py-2.5 text-xs leading-relaxed text-foreground/70"
                style={{ background: `${conv.color}08`, border: `1px solid ${conv.color}15` }}
              >
                <CodeBlock text={ex.assistant} />
              </div>
            </div>
          </div>
        ))}

        {/* Current exchange */}
        <AnimatePresence mode="wait">
          {/* User bubble */}
          <motion.div
            key={`user-${convIdx}-${exchangeIdx}`}
            className="flex justify-end"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="max-w-[85%] rounded-2xl rounded-tr-sm px-4 py-2.5 text-xs bg-white/5 text-foreground/70">
              {phase === "user" ? (
                <TypingText text={exchange.user} onDone={advance} />
              ) : (
                exchange.user
              )}
            </div>
          </motion.div>

          {/* Assistant bubble */}
          {(phase === "assistant" || phase === "waiting") && (
            <motion.div
              key={`assistant-${convIdx}-${exchangeIdx}`}
              className="flex gap-2.5"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div
                className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-white mt-1 ${conv.avatarBg}`}
              >
                {conv.avatar}
              </div>
              <div
                className="max-w-[88%] rounded-2xl rounded-tl-sm px-4 py-2.5 text-xs leading-relaxed text-foreground/70"
                style={{ background: `${conv.color}08`, border: `1px solid ${conv.color}15` }}
              >
                {phase === "assistant" ? (
                  <TypingText text={exchange.assistant} delay={200} onDone={advance} />
                ) : (
                  <CodeBlock text={exchange.assistant} />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Thinking indicator */}
        {phase === "user" && exchangeIdx === 0 && shownExchanges.length === 0 && false && (
          <motion.div className="flex gap-2.5">
            <div className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-white ${conv.avatarBg}`}>
              {conv.avatar}
            </div>
            <div className="flex gap-1.5 items-center px-4 py-3 rounded-2xl rounded-tl-sm" style={{ background: `${conv.color}08` }}>
              {[0, 1, 2].map((i) => (
                <motion.div key={i} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: conv.color }}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Input bar */}
      <div className="px-4 py-3 border-t border-glass-border flex items-center gap-3">
        <div className="flex-1 rounded-xl border border-glass-border px-3 py-2 text-[11px] text-foreground/20 font-mono bg-white/[0.02]">
          Message {conv.model}...
        </div>
        <motion.button
          className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${conv.color}20`, color: conv.color }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </motion.button>
      </div>
    </motion.div>
  );
}
