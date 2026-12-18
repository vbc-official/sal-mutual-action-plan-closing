#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
