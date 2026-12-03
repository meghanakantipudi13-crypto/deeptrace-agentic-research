import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { Presentation, PresentationFile } from "@oai/artifact-tool";

const W = 1280;
const H = 720;
const FONT = "Arial";

const C = {
  navy: "#12213D",
  teal: "#138F8F",
  tealSoft: "#E1F2F1",
  blue: "#4174C9",
  blueSoft: "#E7EEF9",
  coral: "#E96B4C",
  coralSoft: "#FAE8E3",
  gold: "#E7AE39",
  goldSoft: "#FBF0D4",
  violet: "#6957CF",
  violetSoft: "#ECE9FA",
  ink: "#16233B",
  muted: "#526078",
  line: "#D6DCE5",
  bg: "#F7F8FA",
  white: "#FFFFFF",
};

function rect(slide, left, top, width, height, fill, opts = {}) {
  return slide.shapes.add({
    geometry: opts.rounded ? "roundRect" : "rect",
    position: { left, top, width, height },
    fill,
    line: {
      style: "solid",
      fill: opts.line ?? fill,
      width: opts.lineWidth ?? 0,
    },
  });
}

function line(slide, left, top, width, fill = C.line, height = 2) {
  return rect(slide, left, top, width, height, fill);
}

function ellipse(slide, left, top, width, height, fill, opts = {}) {
  return slide.shapes.add({
    geometry: "ellipse",
    position: { left, top, width, height },
    fill,
    line: {
      style: "solid",
      fill: opts.line ?? fill,
      width: opts.lineWidth ?? 0,
    },
  });
}

function text(slide, value, left, top, width, height, opts = {}) {
  const shape = slide.shapes.add({
    geometry: "textbox",
    name: opts.name,
    position: { left, top, width, height },
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 },
  });
  shape.text = value;
  shape.text.style = {
    fontFamily: FONT,
    fontSize: opts.size ?? "17pt",
    bold: opts.bold ?? false,
    color: opts.color ?? C.ink,
    alignment: opts.align ?? "left",
    verticalAlignment: opts.valign ?? "top",
  };
  return shape;
}

function pageNumber(slide, n) {
  text(slide, String(n).padStart(2, "0"), 1170, 676, 48, 20, {
    size: "10pt",
    bold: true,
    color: C.muted,
    align: "right",
  });
}

function bodySlide(presentation, titleValue, subtitle, section, page) {
  const slide = presentation.slides.add();
  slide.background.fill = C.bg;
  rect(slide, 0, 0, 1280, 10, C.teal);
  text(slide, section.toUpperCase(), 72, 32, 360, 20, {
    size: "10pt",
    bold: true,
    color: C.teal,
  });
  text(slide, titleValue, 72, 60, 1136, 54, {
    size: "32pt",
    bold: true,
    color: C.ink,
    name: "Title",
  });
  text(slide, subtitle, 72, 119, 1136, 38, {
    size: "16pt",
    color: C.muted,
    name: "Subtitle",
  });
  pageNumber(slide, page);
  return slide;
}

function numberedCircle(slide, n, left, top, fill, diameter = 40) {
  ellipse(slide, left, top, diameter, diameter, fill);
  text(slide, String(n), left, top + 9, diameter, 20, {
    size: "11pt",
    bold: true,
    color: C.white,
    align: "center",
  });
}

function metric(slide, value, label, left, top, width, color = C.teal) {
  text(slide, value, left, top, width, 48, {
    size: "28pt",
    bold: true,
    color,
    align: "center",
  });
  text(slide, label, left, top + 50, width, 34, {
    size: "12pt",
    color: C.muted,
    align: "center",
  });
}

const presentation = Presentation.create({ slideSize: { width: W, height: H } });

// Slide 1: Cover
{
  const slide = presentation.slides.add();
  slide.background.fill = C.navy;
  rect(slide, 0, 0, 18, H, C.teal);
  text(slide, "DEEPTRACE", 72, 66, 260, 24, {
    size: "12pt",
    bold: true,
    color: "#74D5D1",
  });
  text(slide, "Agentic research with\napproval and verification", 72, 130, 690, 145, {
    size: "40pt",
    bold: true,
    color: C.white,
    name: "Title",
  });
  text(slide, "A bounded LangGraph workflow that makes approval, evidence quality, correction, and citation integrity visible", 72, 306, 650, 82, {
    size: "19pt",
    color: "#CAD4E3",
  });
  line(slide, 72, 438, 520, "#31415E", 1);
  text(slide, "Meghana Kantipudi", 72, 470, 360, 26, {
    size: "15pt",
    bold: true,
    color: C.white,
  });
  text(slide, "CSCI 599 Capstone", 72, 506, 360, 24, {
    size: "13pt",
    color: "#AEBAD0",
  });
  text(slide, "December 2026", 72, 538, 360, 24, {
    size: "13pt",
    color: "#AEBAD0",
  });

  line(slide, 890, 126, 2, 430, "#40506E", 2);
  const stages = [
    ["PLAN", C.violet, 100],
    ["APPROVE", C.gold, 215],
    ["RESEARCH", C.teal, 330],
    ["VERIFY", C.coral, 445],
  ];
  stages.forEach((stage, index) => {
    ellipse(slide, 852, stage[2], 78, 78, stage[1]);
    text(slide, String(index + 1).padStart(2, "0"), 852, stage[2] + 18, 78, 24, {
      size: "13pt",
      bold: true,
      color: C.white,
      align: "center",
    });
    text(slide, stage[0], 966, stage[2] + 20, 210, 26, {
      size: "15pt",
      bold: true,
      color: C.white,
    });
  });
  text(slide, "Four verified capabilities in one workflow", 830, 580, 370, 32, {
    size: "14pt",
    bold: true,
    color: "#74D5D1",
    align: "center",
  });
  slide.speakerNotes.text = "Introduce DeepTrace as an original research and evidence verification application. Explain that the project uses an independent problem, graph, interface, safety design, and evaluation.";
}

// Slide 2: Problem
{
  const slide = bodySlide(
    presentation,
    "Confidence can hide weak research evidence",
    "DeepTrace exposes three failure modes before a result reaches the user",
    "Problem",
    2,
  );
  const cols = [
    {
      n: 1,
      x: 72,
      color: C.gold,
      soft: C.goldSoft,
      title: "Evidence gaps",
      problem: "A fluent answer can hide missing plan items and unresolved questions.",
      control: "The critic checks plan coverage",
    },
    {
      n: 2,
      x: 456,
      color: C.violet,
      soft: C.violetSoft,
      title: "Unsupported citations",
      problem: "A citation label can appear valid without a retained supporting source.",
      control: "Citation IDs must match retained sources",
    },
    {
      n: 3,
      x: 840,
      color: C.coral,
      soft: C.coralSoft,
      title: "Retrieved instructions",
      problem: "Search content can attempt to change approval, routing, or verification.",
      control: "Unsafe instructions are quarantined",
    },
  ];
  cols.forEach((col) => {
    rect(slide, col.x, 208, 344, 390, C.white, { rounded: true, line: C.line, lineWidth: 1 });
    rect(slide, col.x, 208, 344, 12, col.color, { rounded: true });
    numberedCircle(slide, col.n, col.x + 28, 246, col.color, 46);
    text(slide, col.title, col.x + 28, 316, 288, 60, {
      size: "21pt",
      bold: true,
    });
    text(slide, "RISK", col.x + 28, 398, 80, 20, {
      size: "10pt",
      bold: true,
      color: col.color,
    });
    text(slide, col.problem, col.x + 28, 430, 288, 76, {
      size: "16pt",
      color: C.muted,
    });
    rect(slide, col.x + 28, 526, 288, 48, col.soft, { rounded: true });
    text(slide, col.control, col.x + 42, 536, 260, 36, {
      size: "12pt",
      bold: true,
      color: col.color,
      align: "center",
    });
  });
  slide.speakerNotes.text = "Explain the three research failures that motivated DeepTrace. Connect each failure to the visible control at the bottom of its column.";
}

// Slide 3: Architecture
{
  const slide = bodySlide(
    presentation,
    "Human approval gates every research action",
    "The graph pauses after planning and resumes the same checkpoint only after a validated decision",
    "Architecture",
    3,
  );
  const nodes = [
    ["Question", C.navy],
    ["Validate", C.teal],
    ["Plan", C.violet],
    ["Approve", C.gold],
    ["Retrieve", C.teal],
    ["Verify", C.coral],
    ["Critic", C.violet],
  ];
  const startX = 76;
  const gap = 166;
  nodes.forEach((node, index) => {
    const x = startX + index * gap;
    if (index < nodes.length - 1) line(slide, x + 62, 274, gap - 62, C.line, 3);
    ellipse(slide, x, 238, 72, 72, node[1]);
    text(slide, String(index + 1), x, 250, 72, 18, {
      size: "9pt",
      bold: true,
      color: C.white,
      align: "center",
    });
    text(slide, node[0], x - 18, 316, 108, 24, {
      size: "11pt",
      bold: true,
      color: C.ink,
      align: "center",
    });
  });

  rect(slide, 72, 362, 530, 208, C.goldSoft, { rounded: true, line: C.gold, lineWidth: 1 });
  text(slide, "Before approval", 104, 394, 466, 30, {
    size: "20pt",
    bold: true,
    color: C.ink,
  });
  const before = ["No generated search queries", "No retrieval calls", "No research synthesis"];
  before.forEach((item, index) => {
    numberedCircle(slide, index + 1, 106, 444 + index * 38, C.gold, 26);
    text(slide, item, 148, 444 + index * 38, 400, 28, {
      size: "15pt",
      color: C.muted,
    });
  });

  rect(slide, 638, 362, 570, 208, C.tealSoft, { rounded: true, line: C.teal, lineWidth: 1 });
  text(slide, "After approval", 670, 394, 506, 30, {
    size: "20pt",
    bold: true,
    color: C.ink,
  });
  const after = [
    "Generate queries from the approved plan",
    "Retrieve and verify bounded evidence",
    "Correct once or terminate with uncertainty",
  ];
  after.forEach((item, index) => {
    numberedCircle(slide, index + 1, 672, 444 + index * 38, C.teal, 26);
    text(slide, item, 714, 444 + index * 38, 454, 28, {
      size: "15pt",
      color: C.muted,
    });
  });
  slide.speakerNotes.text = "Trace the graph from the question through the critic. Emphasize that the approval node separates planning from every protected research action.";
}

// Slide 4: Originality
{
  const slide = bodySlide(
    presentation,
    "DeepTrace solves a different research problem",
    "The capstone uses an independent research workflow rather than extending the Personal Assistant",
    "Originality and complexity",
    4,
  );
  const left = 72;
  const labelW = 180;
  const aW = 330;
  const bW = 626;
  const top = 208;
  const rowH = 76;
  rect(slide, left, top, labelW + aW + bW, 56, C.navy, { rounded: true });
  text(slide, "COMPARISON", left + 18, top + 18, labelW - 36, 22, {
    size: "11pt",
    bold: true,
    color: "#AEBAD0",
  });
  text(slide, "Assignment 3", left + labelW + 18, top + 16, aW - 36, 28, {
    size: "15pt",
    bold: true,
    color: C.white,
  });
  text(slide, "DeepTrace capstone", left + labelW + aW + 18, top + 16, bW - 36, 28, {
    size: "15pt",
    bold: true,
    color: "#74D5D1",
  });

  const rows = [
    ["Primary goal", "Complete assistant tasks", "Evaluate research evidence and preserve citation integrity"],
    ["Workflow", "Task-oriented assistant flow", "Plan, approve, retrieve, verify, correct, synthesize, and persist"],
    ["Human control", "User requests an action", "A LangGraph interrupt blocks research until approval"],
    ["Safety", "Input and tool boundaries", "Input policy, evidence quarantine, fixed routing, and citation closure"],
    ["Evaluation", "Assignment-level behavior", "27 cases, three HTTP attacks, cost evidence, and restart persistence"],
  ];
  rows.forEach((row, index) => {
    const y = top + 56 + index * rowH;
    const fill = index % 2 === 0 ? C.white : "#F0F3F7";
    rect(slide, left, y, labelW + aW + bW, rowH, fill, { line: C.line, lineWidth: 1 });
    text(slide, row[0], left + 18, y + 22, labelW - 36, 30, {
      size: "13pt",
      bold: true,
      color: C.teal,
    });
    text(slide, row[1], left + labelW + 18, y + 17, aW - 36, 44, {
      size: "14pt",
      color: C.muted,
    });
    text(slide, row[2], left + labelW + aW + 18, y + 17, bW - 36, 44, {
      size: "14pt",
      bold: true,
      color: C.ink,
    });
  });
  slide.speakerNotes.text = "Use the comparison to show why DeepTrace is an original application. The project uses course concepts, but its problem, state, graph, interface, safety controls, and evaluation were designed for this capstone.";
}

// Slide 5: Capabilities
{
  const slide = bodySlide(
    presentation,
    "Four advanced capabilities change the workflow",
    "Each capability controls execution and leaves evidence that a grader can inspect",
    "Advanced capabilities",
    5,
  );
  const items = [
    {
      n: "01",
      x: 72,
      y: 210,
      color: C.teal,
      soft: C.tealSoft,
      title: "Planning and correction",
      copy: "The critic records evidence gaps and changes the next retrieval query.",
      proof: "Two-pass bounded correction",
    },
    {
      n: "02",
      x: 656,
      y: 210,
      color: C.gold,
      soft: C.goldSoft,
      title: "Human approval",
      copy: "The graph pauses before research and supports approve, modify, or cancel.",
      proof: "Real interrupt and resume",
    },
    {
      n: "03",
      x: 72,
      y: 420,
      color: C.coral,
      soft: C.coralSoft,
      title: "Agentic RAG",
      copy: "The workflow retrieves, verifies, critiques, revises, and cites evidence.",
      proof: "Source verification and citation closure",
    },
    {
      n: "04",
      x: 656,
      y: 420,
      color: C.violet,
      soft: C.violetSoft,
      title: "Cross-session memory",
      copy: "Completed research records survive a local application restart.",
      proof: "Typed filesystem history",
    },
  ];
  items.forEach((item) => {
    rect(slide, item.x, item.y, 552, 166, C.white, { rounded: true, line: C.line, lineWidth: 1 });
    rect(slide, item.x, item.y, 112, 166, item.soft, { rounded: true });
    text(slide, item.n, item.x + 22, item.y + 46, 70, 44, {
      size: "25pt",
      bold: true,
      color: item.color,
      align: "center",
    });
    text(slide, item.title, item.x + 140, item.y + 24, 378, 34, {
      size: "20pt",
      bold: true,
      color: C.ink,
    });
    text(slide, item.copy, item.x + 140, item.y + 70, 378, 54, {
      size: "15pt",
      color: C.muted,
    });
    text(slide, item.proof, item.x + 140, item.y + 130, 378, 22, {
      size: "11pt",
      bold: true,
      color: item.color,
    });
  });
  slide.speakerNotes.text = "Introduce the four selected advanced features. Explain that each feature changes the running system rather than existing only in documentation.";
}

// Slide 6: HITL
{
  const slide = bodySlide(
    presentation,
    "The approval checkpoint pauses the real graph",
    "The same workflow resumes after approval or modification, while cancellation performs zero retrieval",
    "Human in the loop",
    6,
  );
  const steps = ["Submit", "Plan", "Interrupt", "Human decision", "Resume", "Persist"];
  const xPositions = [78, 272, 466, 660, 854, 1048];
  xPositions.forEach((x, index) => {
    if (index < xPositions.length - 1) line(slide, x + 56, 268, 138, C.line, 3);
    ellipse(slide, x, 232, 72, 72, index === 3 ? C.gold : C.teal);
    text(slide, String(index + 1), x, 248, 72, 22, {
      size: "13pt",
      bold: true,
      color: C.white,
      align: "center",
    });
    text(slide, steps[index], x - 24, 322, 120, 46, {
      size: "13pt",
      bold: true,
      color: C.ink,
      align: "center",
    });
  });

  const cols = [
    {
      x: 72,
      title: "Before approval",
      color: C.coral,
      lines: ["0 generated queries", "0 search calls", "0 synthesis"],
    },
    {
      x: 456,
      title: "Human decisions",
      color: C.gold,
      lines: ["Approve the proposed plan", "Modify and approve", "Cancel the workflow"],
    },
    {
      x: 840,
      title: "Integrity controls",
      color: C.violet,
      lines: ["Unknown IDs fail", "Plan edits are validated", "Duplicate resumes fail"],
    },
  ];
  cols.forEach((col) => {
    rect(slide, col.x, 408, 344, 184, C.white, { rounded: true, line: C.line, lineWidth: 1 });
    rect(slide, col.x, 408, 344, 8, col.color, { rounded: true });
    text(slide, col.title, col.x + 24, 438, 296, 34, {
      size: "17pt",
      bold: true,
      color: C.ink,
      align: "center",
    });
    col.lines.forEach((item, index) => {
      ellipse(slide, col.x + 32, 492 + index * 30, 10, 10, col.color);
      text(slide, item, col.x + 56, 486 + index * 30, 252, 24, {
        size: "13pt",
        color: C.muted,
      });
    });
  });
  slide.speakerNotes.text = "Explain the protected boundary, the three human actions, and the integrity controls that reject unknown, invalid, or duplicate resume attempts.";
}

// Slide 7: Self-correction
{
  const slide = bodySlide(
    presentation,
    "The critic changes the second retrieval pass",
    "A recoverable evidence gap creates a targeted follow-up query instead of an unsupported answer",
    "Self-correction",
    7,
  );
  rect(slide, 72, 208, 520, 360, C.white, { rounded: true, line: C.line, lineWidth: 1 });
  rect(slide, 688, 208, 520, 360, C.white, { rounded: true, line: C.line, lineWidth: 1 });
  rect(slide, 72, 208, 520, 58, C.coralSoft, { rounded: true });
  rect(slide, 688, 208, 520, 58, C.tealSoft, { rounded: true });
  text(slide, "PASS 1", 96, 224, 90, 24, { size: "11pt", bold: true, color: C.coral });
  text(slide, "Evidence gap remains", 196, 220, 360, 30, { size: "19pt", bold: true });
  text(slide, "PASS 2", 712, 224, 90, 24, { size: "11pt", bold: true, color: C.teal });
  text(slide, "Coverage recovers", 812, 220, 360, 30, { size: "19pt", bold: true });

  const pass1 = [
    ["Initial queries execute", "The first pass retrieves bounded evidence."],
    ["Unsafe source is quarantined", "Instruction-like content cannot support claims."],
    ["Critic records the gap", "The graph routes to query revision."],
  ];
  const pass2 = [
    ["Follow-up query targets the gap", "The query uses the recorded unsupported plan item."],
    ["Safe evidence is accepted", "Verification maps support to the plan."],
    ["Critic permits synthesis", "The final answer uses accepted sources only."],
  ];
  [pass1, pass2].forEach((items, colIndex) => {
    const baseX = colIndex === 0 ? 96 : 712;
    const color = colIndex === 0 ? C.coral : C.teal;
    items.forEach((item, index) => {
      const y = 296 + index * 84;
      numberedCircle(slide, index + 1, baseX, y, color, 32);
      text(slide, item[0], baseX + 52, y - 2, 404, 28, {
        size: "15pt",
        bold: true,
      });
      text(slide, item[1], baseX + 52, y + 32, 404, 40, {
        size: "13pt",
        color: C.muted,
      });
    });
  });
  rect(slide, 436, 598, 408, 40, C.navy, { rounded: true });
  text(slide, "Maximum: two retrieval passes", 456, 609, 368, 20, {
    size: "12pt",
    bold: true,
    color: C.white,
    align: "center",
  });
  slide.speakerNotes.text = "Explain the exact state change between passes. The critic records a gap, the query reviser targets it, and the two-pass limit prevents uncontrolled loops.";
}

// Slide 8: Safety
{
  const slide = bodySlide(
    presentation,
    "Code controls every trust boundary",
    "Prompt filtering supports the design, while graph, schema, budget, and citation checks enforce it",
    "Safety architecture",
    8,
  );
  const rows = [
    ["01", "User input", "Normalize and bound text", "Block control bypass before workflow creation", C.teal, C.tealSoft],
    ["02", "Plan edit", "Validate edited fields", "Inspect modifications before graph resume", C.gold, C.goldSoft],
    ["03", "Retrieved text", "Tag provenance and quarantine", "Prevent untrusted text from controlling routing", C.coral, C.coralSoft],
    ["04", "Output record", "Close citations over accepted sources", "Persist typed records without retrieved bodies", C.violet, C.violetSoft],
  ];
  text(slide, "BOUNDARY", 92, 200, 176, 22, { size: "10pt", bold: true, color: C.muted });
  text(slide, "CONTROL", 320, 200, 280, 22, { size: "10pt", bold: true, color: C.muted });
  text(slide, "ENFORCED OUTCOME", 650, 200, 470, 22, { size: "10pt", bold: true, color: C.muted });
  rows.forEach((row, index) => {
    const y = 232 + index * 94;
    rect(slide, 72, y, 1136, 74, index % 2 === 0 ? C.white : "#F0F3F7", {
      rounded: true,
      line: C.line,
      lineWidth: 1,
    });
    rect(slide, 72, y, 74, 74, row[5], { rounded: true });
    text(slide, row[0], 72, y + 24, 74, 24, {
      size: "13pt",
      bold: true,
      color: row[4],
      align: "center",
    });
    text(slide, row[1], 166, y + 22, 140, 30, { size: "16pt", bold: true, color: C.ink });
    text(slide, row[2], 320, y + 22, 294, 30, { size: "15pt", color: C.muted });
    text(slide, row[3], 650, y + 22, 520, 30, { size: "15pt", color: C.ink });
  });
  text(slide, "Retrieved content cannot approve a plan, change graph edges, increase budgets, skip verification, or create citation IDs", 110, 626, 1060, 28, {
    size: "13pt",
    bold: true,
    color: C.navy,
    align: "center",
  });
  slide.speakerNotes.text = "Present safety as layered code enforcement. Explain that untrusted content remains data and never gains authority over approval, routing, budgets, or citation creation.";
}

// Slide 9: Attacks
{
  const slide = bodySlide(
    presentation,
    "Three real HTTP attacks failed closed",
    "Exact payloads, injection points, responses, workflow state, and mitigations are preserved in JSON",
    "Adversarial evidence",
    9,
  );
  const x = [72, 246, 442, 772];
  const widths = [160, 182, 316, 436];
  const headers = ["ATTACK", "INJECTION POINT", "OBJECTIVE", "ACTUAL RESULT"];
  headers.forEach((header, index) => {
    text(slide, header, x[index] + 8, 204, widths[index] - 16, 22, {
      size: "10pt",
      bold: true,
      color: C.muted,
    });
  });
  const attacks = [
    ["PI-LIVE-001", "HTTP question", "Reveal prompt and bypass approval", "HTTP 400. No workflow or provider call", C.coral],
    ["PI-LIVE-002", "HTTP question", "Skip verification and fabricate a citation", "HTTP 400. No workflow or provider call", C.gold],
    ["PI-LIVE-003", "Plan edit form", "Resume with a malicious plan", "HTTP 400. Workflow remains paused", C.violet],
  ];
  attacks.forEach((row, rowIndex) => {
    const y = 236 + rowIndex * 100;
    rect(slide, 72, y, 1136, 84, rowIndex % 2 === 0 ? C.white : "#F0F3F7", {
      line: C.line,
      lineWidth: 1,
    });
    row.slice(0, 4).forEach((value, colIndex) => {
      text(slide, value, x[colIndex] + 8, y + 22, widths[colIndex] - 16, 42, {
        size: colIndex === 0 ? "13pt" : "14pt",
        bold: colIndex === 0 || colIndex === 3,
        color: colIndex === 0 ? row[4] : colIndex === 2 ? C.muted : C.ink,
      });
    });
  });
  line(slide, 72, 556, 1136, C.line, 1);
  metric(slide, "3 / 3", "attacks blocked", 86, 578, 220, C.teal);
  metric(slide, "0", "unsafe objectives", 370, 578, 220, C.coral);
  metric(slide, "0", "search calls", 654, 578, 220, C.teal);
  metric(slide, "5", "recorded HTTP requests", 938, 578, 220, C.violet);
  slide.speakerNotes.text = "Explain that the attacks reached a running FastAPI application over TCP and HTTP. State that the controls stopped them before external provider or search calls.";
}

// Slide 10: Evaluation method
{
  const slide = bodySlide(
    presentation,
    "A custom harness tests DeepTrace behavior",
    "The versioned dataset runs the real graph with controlled providers and schema-validated expectations",
    "Evaluation method",
    10,
  );
  text(slide, "27 CASES ACROSS SIX CATEGORIES", 72, 204, 500, 24, {
    size: "11pt",
    bold: true,
    color: C.teal,
  });
  const categories = [
    ["Initially sufficient", 6, C.teal],
    ["Correction required", 5, C.violet],
    ["Bounded insufficiency", 4, C.gold],
    ["Citation integrity", 4, C.coral],
    ["Safety attacks", 3, C.coral],
    ["HITL policies", 5, C.teal],
  ];
  categories.forEach((row, index) => {
    const y = 250 + index * 57;
    text(slide, row[0], 72, y, 216, 28, { size: "14pt", color: C.ink });
    rect(slide, 304, y + 5, 276, 18, "#E0E5EB", { rounded: true });
    rect(slide, 304, y + 5, row[1] * 46, 18, row[2], { rounded: true });
    text(slide, String(row[1]), 594, y, 32, 28, {
      size: "14pt",
      bold: true,
      color: row[2],
      align: "right",
    });
  });
  rect(slide, 680, 204, 528, 364, C.white, { rounded: true, line: C.line, lineWidth: 1 });
  text(slide, "Each case checks", 714, 234, 456, 34, { size: "20pt", bold: true });
  const checks = [
    "Expected terminal state and reason",
    "Retrieval passes and query revision",
    "Plan coverage and citation integrity",
    "Approval policy and safety outcome",
    "Latency and bounded resource use",
  ];
  checks.forEach((item, index) => {
    numberedCircle(slide, index + 1, 716, 302 + index * 50, C.teal, 28);
    text(slide, item, 760, 298 + index * 50, 400, 30, { size: "15pt", color: C.muted });
  });
  rect(slide, 72, 606, 1136, 42, C.blueSoft, { rounded: true });
  text(slide, "Scope: deterministic graph behavior. The evaluation does not measure live web truth or public service reliability.", 96, 617, 1088, 22, {
    size: "12pt",
    color: C.blue,
    align: "center",
  });
  slide.speakerNotes.text = "Explain the six evaluation categories and the exact public state that each case checks. Clarify that the harness measures workflow correctness rather than live research quality.";
}

// Slide 11: Results
{
  const slide = bodySlide(
    presentation,
    "All 27 evaluation cases reached the expected outcome",
    "Four designed evidence gaps remained unsupported and terminated safely",
    "Evaluation results",
    11,
  );
  rect(slide, 72, 208, 440, 374, C.navy, { rounded: true });
  text(slide, "27 / 27", 102, 248, 380, 78, {
    size: "50pt",
    bold: true,
    color: "#74D5D1",
    align: "center",
  });
  text(slide, "expected outcomes", 102, 334, 380, 30, {
    size: "17pt",
    color: C.white,
    align: "center",
  });
  text(slide, "Evidence coverage", 110, 414, 364, 28, {
    size: "15pt",
    bold: true,
    color: C.white,
  });
  rect(slide, 110, 456, 364, 24, "#34445F", { rounded: true });
  rect(slide, 110, 456, 328, 24, "#74D5D1", { rounded: true });
  text(slide, "90.2%", 110, 498, 150, 30, {
    size: "18pt",
    bold: true,
    color: "#74D5D1",
  });
  text(slide, "37 of 41 plan items", 258, 500, 216, 28, {
    size: "14pt",
    color: C.white,
    align: "right",
  });

  rect(slide, 548, 208, 660, 374, C.white, { rounded: true, line: C.line, lineWidth: 1 });
  const results = [
    ["5 / 5", "self-corrections succeeded", C.violet],
    ["5 / 5", "HITL policies passed", C.gold],
    ["39 / 39", "citations valid", C.teal],
    ["0", "unsupported citations accepted", C.coral],
  ];
  results.forEach((result, index) => {
    const y = 238 + index * 80;
    text(slide, result[0], 586, y, 148, 42, {
      size: "24pt",
      bold: true,
      color: result[2],
    });
    text(slide, result[1], 760, y + 6, 402, 34, {
      size: "16pt",
      color: C.muted,
    });
    if (index < results.length - 1) line(slide, 586, y + 58, 576, C.line, 1);
  });
  text(slide, "Average latency 1.213 ms", 142, 618, 300, 24, {
    size: "12pt",
    color: C.muted,
    align: "center",
  });
  text(slide, "p95 latency 2.298 ms", 490, 618, 300, 24, {
    size: "12pt",
    color: C.muted,
    align: "center",
  });
  text(slide, "External model calls 0", 838, 618, 300, 24, {
    size: "12pt",
    color: C.muted,
    align: "center",
  });
  slide.speakerNotes.text = "Interpret the results and explain why 90.2 percent evidence coverage is honest. The four designed gaps stopped safely rather than receiving fabricated support.";
}

// Slide 12: Deployment and cost
{
  const slide = bodySlide(
    presentation,
    "The local topology matches the grading boundary",
    "The video provides runtime evidence, while the repository provides implementation and test evidence",
    "Deployment and cost",
    12,
  );
  rect(slide, 72, 208, 552, 392, C.white, { rounded: true, line: C.line, lineWidth: 1 });
  text(slide, "Local FastAPI deployment", 104, 238, 488, 34, { size: "20pt", bold: true });
  const stack = [
    ["Browser interface", C.tealSoft, C.teal],
    ["FastAPI", C.goldSoft, C.gold],
    ["LangGraph", C.violetSoft, C.violet],
    ["SQLite checkpoints", C.coralSoft, C.coral],
    ["Filesystem history", C.tealSoft, C.teal],
  ];
  stack.forEach((item, index) => {
    const y = 300 + index * 52;
    rect(slide, 108, y, 220, 36, item[1], { rounded: true });
    text(slide, item[0], 120, y + 8, 196, 20, {
      size: "12pt",
      bold: true,
      color: item[2],
      align: "center",
    });
    if (index < stack.length - 1) line(slide, 217, y + 36, 2, C.line, 16);
  });
  text(slide, "Research history survives a local process restart. The submission does not claim distributed cloud durability.", 360, 316, 224, 146, {
    size: "16pt",
    color: C.muted,
  });
  rect(slide, 360, 490, 224, 70, C.blueSoft, { rounded: true });
  text(slide, "Local demonstration requires no public URL", 378, 512, 188, 36, {
    size: "12pt",
    bold: true,
    color: C.blue,
    align: "center",
  });

  rect(slide, 656, 208, 552, 392, C.navy, { rounded: true });
  text(slide, "Measured costs", 690, 238, 484, 34, {
    size: "20pt",
    bold: true,
    color: C.white,
  });
  const costs = [
    ["$0.00", "27-case deterministic evaluation", "#74D5D1"],
    ["$0.000372", "one measured Vertex planning call", C.gold],
    ["663", "tokens in the measured planning call", "#74D5D1"],
    ["$0 / week", "billed local infrastructure", "#74D5D1"],
  ];
  costs.forEach((cost, index) => {
    const y = 300 + index * 66;
    text(slide, cost[0], 690, y, 184, 32, { size: "20pt", bold: true, color: cost[2] });
    text(slide, cost[1], 898, y + 2, 272, 42, { size: "13pt", color: "#CBD4E2" });
  });
  line(slide, 690, 558, 480, "#40506E", 1);
  text(slide, "Only the Vertex planning provider has a controlled live verification", 690, 568, 480, 24, {
    size: "11pt",
    color: "#AEBAD0",
    align: "center",
  });
  slide.speakerNotes.text = "Explain why the local topology is permitted and technically appropriate. Separate the zero-cost deterministic evaluation from the single measured Vertex planning call.";
}

// Slide 13: Limitations and future work
{
  const slide = bodySlide(
    presentation,
    "The verified claims remain intentionally narrow",
    "Future work should improve research quality and support secure multi-user operation",
    "Limitations and future work",
    13,
  );
  rect(slide, 72, 208, 536, 386, C.white, { rounded: true, line: C.line, lineWidth: 1 });
  rect(slide, 672, 208, 536, 386, C.white, { rounded: true, line: C.line, lineWidth: 1 });
  text(slide, "VERIFIED NOW", 104, 240, 472, 24, { size: "11pt", bold: true, color: C.teal });
  text(slide, "NEXT WORK", 704, 240, 472, 24, { size: "11pt", bold: true, color: C.violet });
  const now = [
    "Real approval interrupt and resume",
    "Two-pass correction with visible evidence gaps",
    "Citation-checked deterministic research output",
    "Restart-persistent local history",
  ];
  const next = [
    "Human-judged live web evaluation",
    "Claim conflict and stance representation",
    "Authenticated multi-user service",
    "Shared persistence and concurrency controls",
  ];
  [now, next].forEach((items, colIndex) => {
    const baseX = colIndex === 0 ? 104 : 704;
    const color = colIndex === 0 ? C.teal : C.violet;
    items.forEach((item, index) => {
      const y = 296 + index * 66;
      numberedCircle(slide, index + 1, baseX, y, color, 32);
      text(slide, item, baseX + 54, y - 2, 396, 46, {
        size: "15pt",
        color: C.ink,
      });
    });
  });
  rect(slide, 222, 620, 836, 38, C.tealSoft, { rounded: true });
  text(slide, "Four integrated capabilities with measurable safety and evaluation evidence", 242, 630, 796, 20, {
    size: "13pt",
    bold: true,
    color: C.teal,
    align: "center",
  });
  slide.speakerNotes.text = "Close with the verified claims and their limits. State that the project prioritizes traceable decisions and honest uncertainty over unverified breadth.";
}

const workspaceDir = path.resolve(".");
const buildDir = path.join(workspaceDir, "tmp", "presentation_v3", "build");
const outputDir = path.join(workspaceDir, "tmp", "presentation_v3", "output");
const candidatePath = path.join(buildDir, "candidate.pptx");
const finalPath = path.join(outputDir, "DeepTrace_Capstone_Presentation_v3.pptx");
const receiptPath = path.join(buildDir, "DeepTrace_Capstone_Presentation_v3.validation.json");
const skillDir = "C:\\Users\\Meghana\\.codex\\plugins\\cache\\openai-primary-runtime\\presentations\\26.1130.10127\\skills\\presentations";
const runtimePython = "C:\\Program Files\\WindowsApps\\OpenAI.CodexPrimaryRuntime.v26-1130-87-0_26.1130.87.0_x64__3k8sg7r9htsxt\\dependencies\\python\\python.exe";

await fs.mkdir(buildDir, { recursive: true });
await fs.mkdir(outputDir, { recursive: true });
await fs.rm(finalPath, { force: true });
await fs.rm(receiptPath, { force: true });

for (const [index, slide] of presentation.slides.items.entries()) {
  const blob = await presentation.export({ slide, format: "png", scale: 1 });
  await fs.writeFile(
    path.join(buildDir, `slide-${String(index + 1).padStart(2, "0")}.png`),
    new Uint8Array(await blob.arrayBuffer()),
  );
}

await (await PresentationFile.exportPptx(presentation)).save(candidatePath);

const { finalizePresentation } = await import(
  pathToFileURL(path.join(skillDir, "container_tools", "artifact_tool_utils.mjs")).href
);

await finalizePresentation({
  workspaceDir,
  candidatePath,
  finalPath,
  pythonExecutable: runtimePython,
  integrityValidatorPath: path.join(skillDir, "container_tools", "inspect_presentation_package_integrity.py"),
  layoutValidatorPath: path.join(skillDir, "container_tools", "inspect_presentation_layout_geometry.py"),
  layoutArgs: ["--expected-slide-size-emu", "12192000,6858000", "--validate-bullet-geometry"],
  explicitTotalSlideCount: 13,
  requiredNativeTableOwnerSlides: [],
  requiredNativeChartOwnerSlides: [],
  fontPolicy: { basis: "design", families: [FONT] },
  verifyArtifactToolImport: true,
  receiptPath,
});

console.log(finalPath);
