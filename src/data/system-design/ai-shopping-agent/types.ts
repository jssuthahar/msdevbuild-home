/**
 * AI Shopping Agent System Design: the types behind the animated agent run (AgentRun).
 * One scenario = one shopper request played step by step: a packet travels between boxes,
 * the chat on the phone fills in, the trace log grows and the meters add up.
 */
import type { ArchNode, ArchStep, Pattern, DesignOption, SdLesson } from '../mobile/types';

/**
 * msg = a chat message or API call, think = a model call, tool = the agent calls a tool,
 * data = memory read/write, guard = a safety check, reply = the agent answers, ask = the agent asks before acting.
 */
export type AgentStepKind = 'msg' | 'think' | 'tool' | 'data' | 'guard' | 'reply' | 'ask';

export interface ProductCard { icon: string; name: string; price: string; note?: string }

export interface AgentStep {
  from: string;
  to: string;
  kind: AgentStepKind;
  /** Packet label, ≤ 3 words. */
  label: string;
  /** Caption under the stage: what happens and why, one or two short sentences. */
  say: string;
  /** One trace line, as an engineer would see it (tool call → result). */
  trace?: string;
  /** Chat bubble on the phone after this step. */
  chat?: { who: 'shopper' | 'agent'; text: string; cards?: ProductCard[]; cta?: string };
  /** ok (default), bad = something went wrong, fix = a guardrail or pattern saved the run. */
  tone?: 'ok' | 'bad' | 'fix';
  /** Time this hop adds, in ms. */
  ms: number;
  /** Model tokens this hop uses. */
  tok?: number;
  /** Step only plays with guardrails on, or only with them off. No value = always. */
  guard?: 'on' | 'off';
}

export interface AgentScenario {
  id: string;
  icon: string;
  title: string;
  /** What this run teaches, one line. */
  teaches: string;
  steps: AgentStep[];
  /** Final verdict with guardrails on / off (only off when the scenario has guard steps). */
  end: { on: string; off?: string };
}

export interface AgentDesign {
  /** Invented shop and agent names (no real brands). */
  shop: string;
  agent: string;
  nodes: ArchNode[];
  /** Arrows for the Build it game. */
  steps: ArchStep[];
  buildSlots: string[];
  scenarios: AgentScenario[];
  patterns: Pattern[];
  pick: { question: string; options: DesignOption[]; recommended: string };
  /** Lesson 2: the tool list and the tool-call pipeline cases. */
  tools: ToolDef[];
  toolCases: ToolCase[];
  pickTools: { question: string; options: DesignOption[]; recommended: string };
  /** Lesson 3: hybrid search cases and the "what goes in the index?" picker. */
  searchCases: SearchCase[];
  pickIndex: { question: string; options: DesignOption[]; recommended: string };
}

/** How risky a tool is: read = no side effects, undo = changes state but easy to reverse, money = cannot be undone. */
export type ToolRisk = 'read' | 'undo' | 'money';

/** One tool in the list the model sees (name, description, typed inputs). */
export interface ToolDef {
  name: string;
  icon: string;
  /** The description the model reads to decide when to call it. */
  desc: string;
  risk: ToolRisk;
  params: { name: string; type: string; rule: string }[];
  /** What the API returns. */
  returns: string;
}

/** One station of the tool-call pipeline (ToolCallSim). */
export type ToolStation = 'model' | 'schema' | 'policy' | 'api';

/**
 * One event in a tool-call run: the call card moves to `at` and gets a stamp.
 * `args` replaces the JSON on screen (the model's first call, or its corrected retry).
 */
export interface ToolEvent {
  at: ToolStation;
  tone: 'ok' | 'bad' | 'fix' | 'ask';
  /** Stamp text, ≤ 5 words. */
  stamp: string;
  /** Caption: what happened and why. */
  say: string;
  args?: string;
  /** JSON key to highlight in red (the field that is wrong). */
  bad?: string;
}

export interface ToolCase {
  id: string;
  icon: string;
  title: string;
  /** What the shopper said that led to this call. */
  ask: string;
  tool: string;
  teaches: string;
  on: ToolEvent[];
  /** Same call with tool checks off. Missing = the switch changes nothing for this case. */
  off?: ToolEvent[];
  end: { on: string; off?: string };
}

/** A catalogue item in the grounding demo. `fits` = it truly matches what the shopper meant. */
export interface SearchItem { id: string; icon: string; name: string; price: string; note: string; fits?: boolean }

/**
 * One shopper query played through hybrid search (GroundingSim):
 * rewrite → filters → keyword + vector in parallel → RRF merge → semantic ranker → grounded answer.
 * With grounding off, the model answers from memory and the groundedness check fails.
 */
export interface SearchCase {
  id: string;
  icon: string;
  title: string;
  query: string;
  teaches: string;
  /** Search text after the model rewrites the query. */
  text: string;
  filters: string[];
  items: SearchItem[];
  /** Items the filters exclude, with the reason. */
  excluded: { id: string; reason: string }[];
  /** Ranked results of each lane (after filters), with the lane's own score. */
  keyword: { id: string; score: string }[];
  vector: { id: string; score: string }[];
  /** Final order from the semantic ranker (top 3). */
  top: string[];
  /** Captions for the steps that differ per case. */
  say: { rewrite: string; keyword: string; vector: string; rrf: string; rank: string };
  /** Answer with [1] [2] citations that point at `top`. */
  answer: string;
  /** Answer from model memory (grounding off), and what is wrong with it. */
  memory: string;
  wrong: string[];
}

/**
 * An ASA-101 lesson: the standard SdLesson plus which animations its Try it tabs show.
 * runs = AgentRun scenario ids (default: all), patternSet = PatternGallery cards (default: the core six),
 * picker = the "Choose a design" question (default: chatbot / one agent / many), cost = AgentCostSim preset.
 */
export interface AiLessonExtra {
  runs?: string[];
  patternSet?: Pattern[];
  picker?: { question: string; options: DesignOption[]; recommended: string };
  cost?: Partial<CostInputs>;
  /** UserFlow persona ids to show (default: all). */
  flows?: string[];
}
export type AiLesson = SdLesson & AiLessonExtra;

/** Inputs of the cost and capacity simulator (AgentCostSim). */
export interface CostInputs {
  shoppers: number;      // shoppers using the agent per day
  chats: number;         // chats per shopper per day
  calls: number;         // model calls per chat
  tokens: number;        // tokens per model call
  cache: number;         // % of chats answered from semantic cache
  price: number;         // USD per 1M tokens (blended)
  peak: number;          // peak hour share of daily traffic, %
}

/** One question in the evaluation board (EvalBoard): how version A and B score on it. */
export interface EvalRow {
  q: string;
  a: { grounded: boolean; tool: boolean; note: string };
  b: { grounded: boolean; tool: boolean; note: string };
}
