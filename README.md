# Using Mutual Action Plans (MAPs) to Keep Complex Deals on Track (Sử dụng Kế hoạch hành động chung (MAP) giữ thương vụ phức tạp đúng tiến độ)

> **Category / Danh mục:** Sales, CRM & Customer Success | **Repository:** `vbc-official/sal-mutual-action-plan-closing` | **License:** MIT

- **EN:** Creates shared, reverse-engineered Mutual Action Plans (MAPs) with buyers to align technical validation, security, legal, and executive sign-off on a target go-live date.
- **VI:** **Sử dụng Kế hoạch hành động chung (MAP) giữ thương vụ phức tạp đúng tiến độ** - Thiết lập Kế hoạch hành động chung (MAP) tính ngược từ ngày vận hành mục tiêu cùng người mua để đồng bộ các mốc kiểm thử kỹ thuật, bảo mật, pháp lý và phê duyệt cuối.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Using Mutual Action Plans (MAPs) to Keep Complex Deals on Track** (**Sử dụng Kế hoạch hành động chung (MAP) giữ thương vụ phức tạp đúng tiến độ**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Managing multi-stakeholder B2B deals with 30+ day sales cycles, pilots, or formal security/legal reviews.
- Preventing end-of-quarter slippage by surfacing hidden procurement or IT bottlenecks early.
- Transitioning a deal from verbal 'we want to buy' to a predictable, date-driven close.

**Sample Prompts (EN / VI):**
- *"Use `sal-mutual-action-plan-closing` to execute Using Mutual Action Plans (MAPs) to Keep Complex Deals on Track for my current project."*
- *"Áp dụng skill `sal-mutual-action-plan-closing` (Sử dụng Kế hoạch hành động chung (MAP) giữ thương vụ phức tạp đúng tiến độ) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Using Mutual Action Plans (MAPs) to Keep Complex Deals on Track."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- A MAP is co-owned with the buyer and anchored to their desired Go-Live date, not the seller's quota deadline.
- Every milestone requires a single named owner (buyer or seller) and a concrete exit artifact.
- Review the MAP live for 3 minutes at the start or end of every deal interaction.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Target Go-Live Date & Driver** | The buyer's business event or deadline requiring the solution to be live. |
| **Stakeholder & Approver Map** | Names and roles across Business, IT/Security, Legal, and Procurement. |
| **Standard Evaluation Steps** | Required milestones (pilot, infosec review, redlines, PO issuance). |
| **Historical Cycle Benchmarks** | Typical duration for security questionnaires, MSA redlines, and onboarding. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Target Go-Live Date & Driver": "<The buyer's business event or deadline requiring>",
  "Stakeholder & Approver Map": "<Names and roles across Business, IT/Security, Le>",
  "Standard Evaluation Steps": "<Required milestones (pilot, infosec review, redl>",
  "Historical Cycle Benchmarks": "<Typical duration for security questionnaires, MS>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Anchor on the Buyer's Target Go-Live Date
  - Confirm the exact date the buyer needs the solution live in production and the business reason behind it.
  - Factor in implementation and training lead time to establish the required contract signature date.

### Step 2: Reverse-Engineer All Required Milestones
  - Work backward from signature through Procurement/PO, Legal redlines, InfoSec review, and Business Case approval.
  - Include parallel tracks (e.g., start InfoSec review during the pilot rather than waiting for pilot completion).

### Step 3: Assign Dual Ownership and Exit Criteria
  - Assign a specific buyer or seller name to every row rather than generic 'Customer' or 'Vendor' labels.
  - Define what 'Done' looks like for each step (e.g., 'SOC 2 report reviewed and approved by CISO').

### Step 4: Co-Edit and Validate with the Champion
  - Share the draft MAP in a collaborative document and ask the Champion what steps or approvers are missing.
  - Use the MAP to test commitment: if the buyer refuses to own any dates, reassess deal forecast.

### Step 5: Track Weekly and Escalate Slippage Early
  - Update milestone statuses after every call and flag any slipped date alongside its downstream impact on Go-Live.
  - Use slipped milestones to justify executive-to-executive outreach when internal buyer blockers arise.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Required Signature Date = Target Go-Live Date - Standard Implementation Lead Time (Days).
- No milestone may have an unassigned owner or blank target date; every row has 1 named owner and 1 target date.
- Parallelization Rule: Initiate InfoSec and MSA template review at least 14 days before pilot end.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Sending a one-sided internal closing checklist disguised as a MAP anchored to the rep's quarter-end.
- [!] Waiting until the buyer says 'yes' to discover that legal redlines and vendor onboarding take 4 weeks.
- [!] Creating a MAP once and never reviewing or updating it during subsequent calls.

### Verification Checklist
- [ ] Shared, reverse-engineered Mutual Action Plan document with named owners and dates.
- [ ] Confirmed Target Go-Live date and derived Required Signature Date.
- [ ] Parallelized Security, Legal, and Procurement track milestones.
- [ ] Weekly MAP status update cadence logged in CRM.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/sal-mutual-action-plan-closing.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\sal-mutual-action-plan-closing` (Windows) or `~/.gemini/config/plugins/sal-mutual-action-plan-closing` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/sal-mutual-action-plan-closing/` into `.agents/skills/sal-mutual-action-plan-closing` or `.claude/skills/sal-mutual-action-plan-closing`.

### Repository Layout / Cấu trúc tệp
```text
sal-mutual-action-plan-closing/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/sal-mutual-action-plan-closing/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
