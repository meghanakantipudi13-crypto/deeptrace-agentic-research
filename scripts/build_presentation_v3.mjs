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
  slide.background.fill = C.bg;
  rect(slide, 0, 0, W, 10, C.teal);
  rect(slide, 0, 0, 24, H, C.navy);
  text(slide, "CSCI 599 CAPSTONE", 76, 56, 300, 24, {
    size: "11pt",
    bold: true,
    color: C.teal,
  });
  text(slide, "DeepTrace", 76, 104, 620, 62, {
    size: "44pt",
    bold: true,
    color: C.ink,
    name: "Title",
  });
  text(slide, "Agentic research with approval and evidence verification", 76, 176, 650, 50, {
    size: "22pt",
    bold: true,
    color: C.navy,
  });
  text(slide, "Approval gates research before evidence verification and bounded correction", 76, 246, 632, 96, {
    size: "17pt",
    color: C.muted,
  });

  text(slide, "Meghana Kantipudi", 76, 540, 360, 26, {
    size: "15pt",
    bold: true,
    color: C.ink,
  });
  text(slide, "December 2026", 76, 574, 360, 24, {
    size: "13pt",
    color: C.muted,
  });

  rect(slide, 782, 82, 424, 540, C.white, { rounded: true, line: C.line, lineWidth: 1 });
  text(slide, "RESEARCH GRAPH", 818, 112, 352, 22, { size: "10pt", bold: true, color: C.teal });
  const stages = [
    ["Plan", "Typed research plan", C.violet, C.violetSoft],
    ["Approve", "LangGraph interrupt", C.gold, C.goldSoft],
    ["Research", "Bounded retrieval", C.teal, C.tealSoft],
    ["Verify", "Evidence and citations", C.coral, C.coralSoft],
  ];
  stages.forEach((stage, index) => {
    const y = 160 + index * 104;
    if (index < stages.length - 1) line(slide, 864, y + 72, 2, C.line, 32);
    ellipse(slide, 826, y, 76, 76, stage[2]);
    text(slide, String(index + 1), 826, y + 23, 76, 24, {
      size: "13pt", bold: true, color: C.white, align: "center",
    });
    rect(slide, 928, y + 4, 238, 68, stage[3], { rounded: true });
    text(slide, stage[0], 948, y + 14, 198, 24, { size: "15pt", bold: true, color: stage[2] });
    text(slide, stage[1], 948, y + 41, 198, 20, { size: "11pt", color: C.muted });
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
      control: "Critic checks plan coverage",
    },
    {
      n: 2,
      x: 456,
      color: C.violet,
      soft: C.violetSoft,
      title: "Unsupported citations",
      problem: "A citation label can appear valid without a retained supporting source.",
      control: "Citations map to retained sources",
    },
    {
      n: 3,
      x: 840,
      color: C.coral,
      soft: C.coralSoft,
      title: "Retrieved instructions",
      problem: "Search content can attempt to change approval, routing, or verification.",
      control: "Unsafe text stays quarantined",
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
    text(slide, col.control, col.x + 36, 526, 272, 48, {
      size: "11.5pt",
      bold: true,
      color: col.color,
      align: "center",
      valign: "middle",
    });
  });
  slide.speakerNotes.text = "Explain the three research failures that motivated DeepTrace. Connect each failure to the visible control at the bottom of its column.";
}

// Slide 3: Architecture
{
  const slide = bodySlide(
    presentation,
    "Human approval protects the research boundary",
    "FastAPI validates user actions, LangGraph owns execution, and typed state crosses every node boundary",
    "Architecture",
    3,
  );
  const laneX = [72, 340, 608, 876];
  const laneW = 240;
  const laneData = [
    ["INTERFACE", "FastAPI + Jinja", "Question validation\nApproval routes\nExecution view", C.blue, C.blueSoft],
    ["ORCHESTRATION", "LangGraph", "Typed ResearchState\nFixed graph edges\nBounded routing", C.violet, C.violetSoft],
    ["RESEARCH", "Providers", "PlanModel\nSearchProvider\nEvidence verifier", C.teal, C.tealSoft],
    ["PERSISTENCE", "State stores", "SQLite checkpoints\nFilesystem history\nJSON evidence", C.coral, C.coralSoft],
  ];
  laneData.forEach((lane, index) => {
    const x = laneX[index];
    rect(slide, x, 198, laneW, 188, C.white, { rounded: true, line: C.line, lineWidth: 1 });
    rect(slide, x, 198, laneW, 44, lane[4], { rounded: true });
    text(slide, lane[0], x + 18, 198, laneW - 36, 44, { size: "10pt", bold: true, color: lane[3], valign: "middle" });
    text(slide, lane[1], x + 18, 262, laneW - 36, 28, { size: "16pt", bold: true });
    text(slide, lane[2], x + 18, 310, laneW - 36, 62, { size: "13pt", color: C.muted });
    if (index < laneData.length - 1) {
      line(slide, x + laneW, 290, 28, C.line, 3);
      ellipse(slide, x + laneW + 22, 284, 12, 12, lane[3]);
    }
  });

  text(slide, "GRAPH EXECUTION", 72, 420, 240, 20, { size: "10pt", bold: true, color: C.teal });
  const nodes = ["Validate", "Plan", "Gate", "Query", "Retrieve", "Verify", "Critic", "Answer"];
  nodes.forEach((node, index) => {
    const x = 72 + index * 139;
    if (index < nodes.length - 1) line(slide, x + 78, 488, 61, C.line, 3);
    rect(slide, x, 456, 92, 64, index === 2 ? C.goldSoft : index >= 4 ? C.tealSoft : C.violetSoft, {
      rounded: true,
      line: index === 2 ? C.gold : index >= 4 ? C.teal : C.violet,
      lineWidth: 1,
    });
    text(slide, node, x + 8, 456, 76, 64, {
      size: "10pt", bold: true, color: index === 2 ? C.gold : index >= 4 ? C.teal : C.violet, align: "center", valign: "middle",
    });
  });

  rect(slide, 72, 554, 1136, 74, C.navy, { rounded: true });
  text(slide, "Protected boundary", 96, 554, 170, 74, { size: "14pt", bold: true, color: C.white, valign: "middle" });
  text(slide, "interrupt() writes the checkpoint before query generation. Only a validated human decision resumes that workflow ID.", 282, 554, 886, 74, {
    size: "14pt", color: "#D6DEEA", valign: "middle",
  });
  slide.speakerNotes.text = "Explain the four architectural layers and the typed contracts between them. Trace execution across the graph and identify the interrupt as the boundary that protects query generation, retrieval, verification, and synthesis.";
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
    "Four advanced capabilities share one typed workflow",
    "Each capability changes graph execution and produces inspectable runtime evidence",
    "Advanced capabilities",
    5,
  );
  const items = [
    {
      n: "01",
      y: 214,
      color: C.teal,
      soft: C.tealSoft,
      title: "Planning and correction",
      mechanism: "Critic stores evidence_gaps and routes one targeted query revision.",
      evidence: "5 of 5 correction cases passed",
    },
    {
      n: "02",
      y: 304,
      color: C.gold,
      soft: C.goldSoft,
      title: "Human approval",
      mechanism: "interrupt() and Command(resume=...) preserve the workflow ID.",
      evidence: "5 of 5 approval policies passed",
    },
    {
      n: "03",
      y: 394,
      color: C.coral,
      soft: C.coralSoft,
      title: "Agentic RAG",
      mechanism: "Retrieval, verification, critique, revision, and citation closure run as graph nodes.",
      evidence: "39 of 39 citations valid",
    },
    {
      n: "04",
      y: 484,
      color: C.violet,
      soft: C.violetSoft,
      title: "Persistent memory",
      mechanism: "Typed research records persist separately from transient checkpoints.",
      evidence: "Restart persistence tests passed",
    },
  ];
  text(slide, "CAPABILITY", 162, 184, 276, 20, { size: "10pt", bold: true, color: C.muted });
  text(slide, "IMPLEMENTATION", 456, 184, 470, 20, { size: "10pt", bold: true, color: C.muted });
  text(slide, "VERIFICATION", 954, 184, 230, 20, { size: "10pt", bold: true, color: C.muted });
  items.forEach((item) => {
    rect(slide, 72, item.y, 1136, 74, C.white, { rounded: true, line: C.line, lineWidth: 1 });
    rect(slide, 72, item.y, 70, 74, item.soft, { rounded: true });
    text(slide, item.n, 72, item.y, 70, 74, { size: "13pt", bold: true, color: item.color, align: "center", valign: "middle" });
    text(slide, item.title, 162, item.y, 268, 74, { size: "16pt", bold: true, color: C.ink, valign: "middle" });
    text(slide, item.mechanism, 456, item.y, 466, 74, { size: "14pt", color: C.muted, valign: "middle" });
    text(slide, item.evidence, 954, item.y, 230, 74, { size: "13pt", bold: true, color: item.color, valign: "middle" });
  });
  slide.speakerNotes.text = "Introduce the four selected advanced features. Connect each implementation mechanism to its runtime or automated verification evidence.";
}

// Slide 6: HITL
{
  const slide = bodySlide(
    presentation,
    "LangGraph resumes the exact interrupted workflow",
    "A UUID thread key links the checkpoint, validated human decision, and resumed execution",
    "Human in the loop",
    6,
  );
  const steps = ["Submit", "Plan", "interrupt()", "Human decision", "Resume", "Continue"];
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
      title: "Checkpoint state",
      color: C.coral,
      lines: ["UUID workflow ID", "status: awaiting_approval", "0 search calls"],
    },
    {
      x: 456,
      title: "Validated decisions",
      color: C.gold,
      lines: ["approve retains plan", "modify validates plan items", "cancel terminates safely"],
    },
    {
      x: 840,
      title: "Resume integrity",
      color: C.violet,
      lines: ["Command(resume=...)", "Only interrupted runs resume", "Duplicate decisions rejected"],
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
  slide.speakerNotes.text = "Explain the exact interrupt and resume mechanism. A UUID identifies the saved checkpoint. The API accepts an explicit human decision, validates the current workflow status, and passes that payload through Command resume. Unknown, completed, cancelled, and duplicate decisions fail without research execution.";
}

// Slide 7: Self-correction
{
  const slide = bodySlide(
    presentation,
    "Critic state changes the next retrieval query",
    "The first pass records an unsupported plan item, then the second pass targets that exact gap",
    "Self-correction",
    7,
  );
  rect(slide, 72, 208, 520, 360, C.white, { rounded: true, line: C.line, lineWidth: 1 });
  rect(slide, 688, 208, 520, 360, C.white, { rounded: true, line: C.line, lineWidth: 1 });
  rect(slide, 72, 208, 520, 58, C.coralSoft, { rounded: true });
  rect(slide, 688, 208, 520, 58, C.tealSoft, { rounded: true });
  text(slide, "PASS 1", 96, 208, 90, 58, { size: "11pt", bold: true, color: C.coral, valign: "middle" });
  text(slide, "Evidence gap remains", 196, 208, 360, 58, { size: "19pt", bold: true, valign: "middle" });
  text(slide, "PASS 2", 712, 208, 90, 58, { size: "11pt", bold: true, color: C.teal, valign: "middle" });
  text(slide, "Coverage recovers", 812, 208, 360, 58, { size: "19pt", bold: true, valign: "middle" });

  const pass1 = [
    ["retrieval_iteration = 1", "Initial queries retrieve a bounded result set."],
    ["verification_status = unsafe", "Instruction-like content enters quarantine."],
    ["evidence_gaps gains an item", "route_selected changes to revise_query."],
  ];
  const pass2 = [
    ["revised_query targets the gap", "The generator uses the unsupported plan item."],
    ["retrieval_iteration = 2", "Verification maps safe evidence to the plan."],
    ["route_selected = synthesize", "The answer uses accepted sources only."],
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
  text(slide, "Loop guard: retrieval_iteration < 2", 456, 598, 368, 40, {
    size: "12pt",
    bold: true,
    color: C.white,
    align: "center",
    valign: "middle",
  });
  slide.speakerNotes.text = "Explain the exact public state changes between passes. The critic writes an evidence gap and selects the revision route. The query generator consumes that state, while the retrieval iteration guard prevents uncontrolled loops.";
}

// Slide 8: Safety
{
  const slide = bodySlide(
    presentation,
    "Code enforces trust boundaries and execution limits",
    "Input policy supports the design, while schemas and fixed graph edges control every protected action",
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
    const y = 232 + index * 82;
    rect(slide, 72, y, 1136, 66, index % 2 === 0 ? C.white : "#F0F3F7", {
      rounded: true,
      line: C.line,
      lineWidth: 1,
    });
    rect(slide, 72, y, 74, 66, row[5], { rounded: true });
    text(slide, row[0], 72, y, 74, 66, {
      size: "13pt",
      bold: true,
      color: row[4],
      align: "center",
      valign: "middle",
    });
    text(slide, row[1], 166, y, 140, 66, { size: "16pt", bold: true, color: C.ink, valign: "middle" });
    text(slide, row[2], 320, y, 294, 66, { size: "15pt", color: C.muted, valign: "middle" });
    text(slide, row[3], 650, y, 520, 66, { size: "15pt", color: C.ink, valign: "middle" });
  });
  rect(slide, 72, 580, 1136, 60, C.navy, { rounded: true });
  text(slide, "Runtime limits", 96, 580, 150, 60, { size: "13pt", bold: true, color: C.white, valign: "middle" });
  text(slide, "Question 500 chars   Plan 8 items   Queries 3 + 2   Results 3/query   Sources 12   Retrieval passes 2   POST 30/min", 258, 580, 918, 60, {
    size: "12pt", color: "#D6DEEA", align: "center", valign: "middle",
  });
  slide.speakerNotes.text = "Present safety as layered code enforcement. Explain that untrusted content remains data and never gains authority over approval, routing, budgets, or citation creation. Read the runtime limits as safeguards against unbounded execution.";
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
      text(slide, value, x[colIndex] + 8, y, widths[colIndex] - 16, 84, {
        size: colIndex === 0 ? "13pt" : "14pt",
        bold: colIndex === 0 || colIndex === 3,
        color: colIndex === 0 ? row[4] : colIndex === 2 ? C.muted : C.ink,
        valign: "middle",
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
    "The evaluation replays 27 cases through the real graph",
    "deeptrace-eval-v1 uses controlled providers, strict expected states, and schema-validated result artifacts",
    "Evaluation method",
    10,
  );
  text(slide, "CASE DISTRIBUTION", 72, 204, 500, 24, {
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
  text(slide, "Scoring contract", 714, 234, 456, 34, { size: "20pt", bold: true });
  const checks = [
    "Terminal status and stop reason",
    "Retrieval iterations and revised query",
    "Supported plan items and citation IDs",
    "Approval decision and safety outcome",
    "Per-case latency and provider calls",
  ];
  checks.forEach((item, index) => {
    numberedCircle(slide, index + 1, 716, 302 + index * 50, C.teal, 28);
    text(slide, item, 760, 298 + index * 50, 400, 30, { size: "15pt", color: C.muted });
  });
  rect(slide, 72, 606, 1136, 42, C.blueSoft, { rounded: true });
  text(slide, "Artifacts: versioned JSON dataset, per-case actuals, aggregate metrics, preserved failures, and generated Markdown report", 96, 617, 1088, 22, {
    size: "12pt", color: C.blue, align: "center",
  });
  slide.speakerNotes.text = "Explain the six categories and the exact public state that each case checks. The same ResearchWorkflow runs for evaluation, with controlled providers replacing external variability. The runner preserves per-case actuals and failures before calculating aggregate metrics.";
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
    "Local deployment is reproducible and low cost",
    "FastAPI, LangGraph, SQLite checkpoints, and filesystem history run in one documented local process",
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
    text(slide, item[0], 120, y, 196, 36, {
      size: "12pt",
      bold: true,
      color: item[2],
      align: "center",
      valign: "middle",
    });
    if (index < stack.length - 1) line(slide, 217, y + 36, 2, C.line, 16);
  });
  text(slide, "Checkpoints resume the graph. Typed history preserves completed research after a process restart.", 360, 316, 224, 150, {
    size: "14pt",
    color: C.muted,
  });
  rect(slide, 360, 490, 224, 70, C.blueSoft, { rounded: true });
  text(slide, "No public URL required", 378, 490, 188, 70, {
    size: "12pt",
    bold: true,
    color: C.blue,
    align: "center",
    valign: "middle",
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
    ["415 + 248", "input and output tokens", "#74D5D1"],
    ["$0 / week", "billed local infrastructure", "#74D5D1"],
  ];
  costs.forEach((cost, index) => {
    const y = 300 + index * 66;
    text(slide, cost[0], 690, y, 184, 32, { size: "20pt", bold: true, color: cost[2] });
    text(slide, cost[1], 898, y + 2, 272, 42, { size: "13pt", color: "#CBD4E2" });
  });
  line(slide, 690, 558, 480, "#40506E", 1);
  text(slide, "Vertex: gemini-3.5-flash-lite, global, one live planning call", 690, 572, 480, 20, {
    size: "10pt",
    color: "#AEBAD0",
    align: "center",
  });
  slide.speakerNotes.text = "Explain why the local topology is permitted and technically appropriate for a reproducible grading demo. Separate the zero-cost deterministic evaluation from the single measured Vertex planning call. Tavily, GCS, PostgreSQL, and Cloud Run adapters are not part of the submission runtime.";
}

// Slide 13: Limitations and future work
{
  const slide = bodySlide(
    presentation,
    "Future work follows the current technical limits",
    "Each next step addresses a specific gap in evaluation, evidence modeling, access control, or persistence",
    "Limitations and future work",
    13,
  );
  text(slide, "CURRENT LIMIT", 92, 198, 260, 20, { size: "10pt", bold: true, color: C.muted });
  text(slide, "TECHNICAL CONSEQUENCE", 434, 198, 330, 20, { size: "10pt", bold: true, color: C.muted });
  text(slide, "NEXT ENGINEERING STEP", 824, 198, 350, 20, { size: "10pt", bold: true, color: C.muted });
  const rows = [
    ["Controlled-provider benchmark", "Measures graph correctness with fixed evidence", "Add labeled live-web cases and human relevance scoring", C.teal, C.tealSoft],
    ["Binary evidence support", "Does not represent source conflict or stance", "Model claim-level support, contradiction, and uncertainty", C.coral, C.coralSoft],
    ["Single-user local service", "No identity or per-user authorization boundary", "Add authentication, ownership checks, and audit retention", C.gold, C.goldSoft],
    ["Local checkpoint and history stores", "No shared failover or multi-process coordination", "Move to PostgreSQL checkpoints and managed object storage", C.violet, C.violetSoft],
  ];
  rows.forEach((row, index) => {
    const y = 228 + index * 94;
    rect(slide, 72, y, 1136, 76, index % 2 === 0 ? C.white : "#F0F3F7", { rounded: true, line: C.line, lineWidth: 1 });
    rect(slide, 72, y, 12, 76, row[4], { rounded: true });
    text(slide, row[0], 104, y, 292, 76, { size: "14pt", bold: true, color: row[3], valign: "middle" });
    text(slide, row[1], 434, y, 330, 76, { size: "14pt", color: C.muted, valign: "middle" });
    text(slide, row[2], 824, y, 350, 76, { size: "14pt", bold: true, color: C.ink, valign: "middle" });
  });
  rect(slide, 250, 614, 780, 48, C.tealSoft, { rounded: true });
  text(slide, "Submission evidence includes code, 71 tests, evaluation, attack traces, slides, and video", 270, 614, 740, 48, {
    size: "11.5pt", bold: true, color: C.teal, align: "center", valign: "middle",
  });
  slide.speakerNotes.text = "Close by connecting each limitation to a concrete engineering step. The next phase should expand evidence quality, security, and persistence without weakening the existing bounded graph semantics.";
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
