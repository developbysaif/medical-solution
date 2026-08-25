# Clinical Rule Engine & Version Governance

## 1. Core Operating Principle
> **Clinical logic is 100% deterministic and completely independent of generative LLMs.**

Medical decisions and risk classifications are evaluated against version-controlled clinical rules approved by the **Ministry of National Health Services, Regulations & Coordination (MoNHSRC)** and **WHO Antenatal Care Guidelines**.

## 2. Active Clinical Rules (v1.0.4-PAK-MCH)

| Rule Code | Clinical Condition | Deterministic Logic | Risk Category | Primary Action |
|---|---|---|---|---|
| `CR-HDP-001` | Severe Preeclampsia / HDP | BP >= 140/90 mmHg + Headache or Visual Blurring | `HIGH_RISK` | Emergency CEmONC transfer via 1122 |
| `CR-APH-001` | Antepartum Hemorrhage | Vaginal Bleeding > 20 weeks GA | `HIGH_RISK` | CEmONC Transfer + Blood Bank Mobilization |
| `CR-RFM-001` | Reduced Fetal Movements | < 10 kicks in 2 hours (> 28w GA) | `HIGH_RISK` | Urgent Ultrasound & CTG Referral |
| `CR-PRM-001` | Premature Rupture of Membranes | Leaking Amniotic Fluid / Foul Discharge | `HIGH_RISK` | Hospital Prophylactic Antibiotics |
| `CR-GMP-001` | Grand Multiparity Risk | Parity >= 4 | `NEEDS_REVIEW` | Planned Hospital Delivery Plan |

## 3. Version Lifecycle
Every clinical rule transitions through four auditable states:
`DRAFT` → `UNDER_REVIEW` → `APPROVED` → `RETIRED`.
Only `APPROVED` rules are executed in production field workflows.
