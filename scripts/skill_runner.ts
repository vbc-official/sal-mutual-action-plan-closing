import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "356",
  "slug": "sal-mutual-action-plan-closing",
  "title": "Using Mutual Action Plans (MAPs) to Keep Complex Deals on Track",
  "description": "Creates shared, reverse-engineered Mutual Action Plans (MAPs) with buyers to align technical validation, security, legal, and executive sign-off on a target go-live date.",
  "category": "Sales, CRM & Customer Success",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Target Go-Live Date & Driver",
      "detail": "The buyer's business event or deadline requiring the solution to be live."
    },
    {
      "field": "Stakeholder & Approver Map",
      "detail": "Names and roles across Business, IT/Security, Legal, and Procurement."
    },
    {
      "field": "Standard Evaluation Steps",
      "detail": "Required milestones (pilot, infosec review, redlines, PO issuance)."
    },
    {
      "field": "Historical Cycle Benchmarks",
      "detail": "Typical duration for security questionnaires, MSA redlines, and onboarding."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Anchor on the Buyer's Target Go-Live Date",
      "actions": [
        "Confirm the exact date the buyer needs the solution live in production and the business reason behind it.",
        "Factor in implementation and training lead time to establish the required contract signature date."
      ]
    },
    {
      "stepTitle": "Reverse-Engineer All Required Milestones",
      "actions": [
        "Work backward from signature through Procurement/PO, Legal redlines, InfoSec review, and Business Case approval.",
        "Include parallel tracks (e.g., start InfoSec review during the pilot rather than waiting for pilot completion)."
      ]
    },
    {
      "stepTitle": "Assign Dual Ownership and Exit Criteria",
      "actions": [
        "Assign a specific buyer or seller name to every row rather than generic 'Customer' or 'Vendor' labels.",
        "Define what 'Done' looks like for each step (e.g., 'SOC 2 report reviewed and approved by CISO')."
      ]
    },
    {
      "stepTitle": "Co-Edit and Validate with the Champion",
      "actions": [
        "Share the draft MAP in a collaborative document and ask the Champion what steps or approvers are missing.",
        "Use the MAP to test commitment: if the buyer refuses to own any dates, reassess deal forecast."
      ]
    },
    {
      "stepTitle": "Track Weekly and Escalate Slippage Early",
      "actions": [
        "Update milestone statuses after every call and flag any slipped date alongside its downstream impact on Go-Live.",
        "Use slipped milestones to justify executive-to-executive outreach when internal buyer blockers arise."
      ]
    }
  ],
  "rules": [
    "Required Signature Date = Target Go-Live Date - Standard Implementation Lead Time (Days).",
    "No milestone may have an unassigned owner or blank target date; every row has 1 named owner and 1 target date.",
    "Parallelization Rule: Initiate InfoSec and MSA template review at least 14 days before pilot end."
  ],
  "pitfalls": [
    "Sending a one-sided internal closing checklist disguised as a MAP anchored to the rep's quarter-end.",
    "Waiting until the buyer says 'yes' to discover that legal redlines and vendor onboarding take 4 weeks.",
    "Creating a MAP once and never reviewing or updating it during subsequent calls."
  ],
  "checklist": [
    "Shared, reverse-engineered Mutual Action Plan document with named owners and dates.",
    "Confirmed Target Go-Live date and derived Required Signature Date.",
    "Parallelized Security, Legal, and Procurement track milestones.",
    "Weekly MAP status update cadence logged in CRM."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
