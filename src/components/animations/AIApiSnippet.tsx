"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const snippets = [
  {
    lang: "Anthropic SDK",
    color: "#d97706",
    badge: "Claude",
    code: `import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// AI Resume Screening Agent
const result = await client.messages.create({
  model: "claude-sonnet-4-5",
  max_tokens: 1024,
  system: \`You are an expert HR recruiter.
Analyze the resume and score it 0-100
against the job description.\`,
  messages: [
    {
      role: "user",
      content: \`JD: \${jobDescription}\\nResume: \${resumeText}\`,
    },
  ],
});

const score = parseScore(result.content[0].text);
if (score >= 75) await scheduleInterview(candidate);`,
  },
  {
    lang: "OpenAI SDK",
    color: "#10a37f",
    badge: "GPT-4o",
    code: `import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Multi-utility chatbot with tool use
const response = await openai.chat.completions.create({
  model: "gpt-4o",
  tools: [
    { type: "function", function: searchKnowledgeBase },
    { type: "function", function: createCalendarEvent },
    { type: "function", function: sendNotification },
  ],
  messages: [
    { role: "system", content: AGENT_SYSTEM_PROMPT },
    { role: "user", content: userMessage },
  ],
  tool_choice: "auto",
});

await handleToolCalls(response.choices[0].message);`,
  },
  {
    lang: "LangChain",
    color: "#6366f1",
    badge: "Orchestration",
    code: `from langchain_anthropic import ChatAnthropic
from langchain.agents import create_tool_calling_agent
from langchain_core.prompts import ChatPromptTemplate

llm = ChatAnthropic(model="claude-sonnet-4-5")

# AI Workflow Orchestration Pipeline
prompt = ChatPromptTemplate.from_messages([
    ("system", ORCHESTRATOR_PROMPT),
    ("human", "{input}"),
    ("placeholder", "{agent_scratchpad}"),
])

agent = create_tool_calling_agent(
    llm=llm,
    tools=[resume_parser, calendar_api, email_sender],
    prompt=prompt,
)

# Run end-to-end AI pipeline
result = await agent.ainvoke({
    "input": "Process 50 resumes for the ML role"
})`,
  },
  {
    lang: "Power Automate",
    color: "#0078d4",
    badge: "Copilot",
    code: `// Copilot Studio + Power Automate Integration
// Trigger: New file in SharePoint

{
  "trigger": "When_file_created",
  "actions": [
    {
      "name": "Parse_Resume_AI",
      "type": "AIBuilder.AnalyzeDocument",
      "inputs": { "file": "@triggerBody()" }
    },
    {
      "name": "Call_Screening_Agent",
      "type": "Http.POST",
      "uri": "https://api.agents.contoso.com/screen",
      "body": {
        "resumeData": "@outputs('Parse_Resume_AI')",
        "jobId": "@triggerOutputs()?['jobId']"
      }
    },
    {
      "name": "Notify_Recruiter",
      "type": "Teams.PostMessage",
      "condition": "@greater(body('Call_Screening_Agent').score, 75)"
    }
  ]
}`,
  },
];

const tokenColors: Record<string, string> = {
  import: "#c678dd",
  from: "#c678dd",
  const: "#c678dd",
  await: "#c678dd",
  async: "#c678dd",
  if: "#c678dd",
  return: "#c678dd",
  new: "#c678dd",
};

function colorizeCode(code: string, color: string) {
  return code.split("\n").map((line, i) => {
    const isComment = line.trim().startsWith("//") || line.trim().startsWith("#");
    const isString = false;
    return (
      <div key={i} className="leading-[1.7]">
        <span className="select-none text-foreground/15 mr-3 text-[10px]">{String(i + 1).padStart(2, " ")}</span>
        {isComment ? (
          <span className="text-foreground/25 italic">{line}</span>
        ) : (
          <span>
            {line.split(/(\s+|["'`].*?["'`]|\/\/.*$)/).map((token, j) => {
              if (token.match(/^["'`].*["'`]$/) || token.match(/^`/)) {
                return <span key={j} style={{ color: "#98c379" }}>{token}</span>;
              }
              if (tokenColors[token.trim()]) {
                return <span key={j} style={{ color: tokenColors[token.trim()] }}>{token}</span>;
              }
              if (token.match(/^\d+$/)) {
                return <span key={j} style={{ color: "#d19a66" }}>{token}</span>;
              }
              return <span key={j} className="text-foreground/60">{token}</span>;
            })}
          </span>
        )}
      </div>
    );
  });
}

export default function AIApiSnippet() {
  const [active, setActive] = useState(0);
  const snippet = snippets[active];

  return (
    <motion.div
      className="glass-card rounded-2xl overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      style={{ borderColor: `${snippet.color}25`, borderWidth: 1 }}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-glass-border bg-white/[0.02]">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
          <div className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="text-xs text-foreground/30 font-mono ml-2">ai-integrations</span>
        <motion.span
          className="ml-auto text-[10px] font-mono px-2 py-0.5 rounded-full"
          style={{ color: snippet.color, backgroundColor: `${snippet.color}15` }}
          key={active}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {snippet.badge}
        </motion.span>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-glass-border overflow-x-auto">
        {snippets.map((s, i) => (
          <button
            key={s.lang}
            onClick={() => setActive(i)}
            className="px-4 py-2 text-[11px] font-mono whitespace-nowrap transition-all"
            style={{
              color: i === active ? s.color : "rgba(255,255,255,0.2)",
              borderBottom: i === active ? `2px solid ${s.color}` : "2px solid transparent",
              background: i === active ? `${s.color}08` : "transparent",
            }}
          >
            {s.lang}
          </button>
        ))}
      </div>

      {/* Code */}
      <div className="relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="p-4 font-mono text-[11px] sm:text-[12px] overflow-x-auto max-h-[320px] overflow-y-auto"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.25 }}
          >
            {colorizeCode(snippet.code, snippet.color)}
          </motion.div>
        </AnimatePresence>

        {/* Copy badge */}
        <div className="absolute top-3 right-3">
          <motion.div
            className="text-[9px] font-mono px-2 py-1 rounded-md border border-glass-border text-foreground/20 cursor-pointer hover:text-foreground/40 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            copy
          </motion.div>
        </div>
      </div>

      {/* Status bar */}
      <div
        className="flex items-center justify-between px-4 py-1.5 border-t border-glass-border text-[10px] font-mono"
        style={{ background: `${snippet.color}06` }}
      >
        <span className="text-foreground/20">{snippet.lang}</span>
        <div className="flex items-center gap-3 text-foreground/20">
          <span>{snippet.code.split("\n").length} lines</span>
          <span style={{ color: snippet.color }}>●</span>
        </div>
      </div>
    </motion.div>
  );
}
