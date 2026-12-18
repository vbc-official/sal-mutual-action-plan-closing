#!/usr/bin/env python3
"""Python runner and input validator for sal-mutual-action-plan-closing."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def export_markdown_report(payload: Dict[str, Any], out_path: Path) -> None:
    """Write a complete Markdown audit and checklist report to disk."""
    validation = validate_payload(payload)
    sections = [
        render_runbook(payload),
        "",
        "## Readiness Assessment",
        f"- Ready: {validation['ready']}",
        f"- Readiness Score: {validation['readinessPercent']}%",
        f"- Missing Fields: {', '.join(validation['missingFields']) or 'None'}",
        "",
        "## Key Rules & Guardrails",
    ]
    for rule in SKILL_SPEC["rules"]:
        sections.append(f"- {rule}")
    sections.append("")
    sections.append("## Common Pitfalls")
    for pitfall in SKILL_SPEC["pitfalls"]:
        sections.append(f"- {pitfall}")
    out_path.write_text("\n".join(sections) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
