#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="356"
SKILL_SLUG="sal-mutual-action-plan-closing"
REPO_URL="https://github.com/vbc-official/sal-mutual-action-plan-closing.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Target Go-Live Date & Driver" "The buyer's business event or deadline requiring the solution to be live."
  printf '  - %s: %s\n' "Stakeholder & Approver Map" "Names and roles across Business, IT/Security, Legal, and Procurement."
  printf '  - %s: %s\n' "Standard Evaluation Steps" "Required milestones (pilot, infosec review, redlines, PO issuance)."
  printf '  - %s: %s\n' "Historical Cycle Benchmarks" "Typical duration for security questionnaires, MSA redlines, and onboarding."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Shared, reverse-engineered Mutual Action Plan document with named owners and dates."
  printf '%s\n' "2. [ ] Confirmed Target Go-Live date and derived Required Signature Date."
  printf '%s\n' "3. [ ] Parallelized Security, Legal, and Procurement track milestones."
  printf '%s\n' "4. [ ] Weekly MAP status update cadence logged in CRM."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
