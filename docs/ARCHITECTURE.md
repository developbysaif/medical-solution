# System Architecture & Technical Specifications

## 1. Overview
The **LHW Maternal & Child Health Digital Toolkit** is an offline-first, clinical decision-support and workflow platform engineered for Pakistan's frontline healthcare ecosystem (Lady Health Workers, Lady Health Supervisors, Hospital Clinicians, District Health Officers, and Provincial Health Directorates).

```
+-----------------------------------------------------------------------------------+
|                                 CLIENT TIER                                       |
|  Next.js 14 Responsive Web & Mobile PWA (Urdu & English, RTL Supported)          |
|  - LHW Field App    - Supervisor Portal    - Clinician Desk    - Admin & Rules    |
+------------------------------------------+----------------------------------------+
                                           |
                              Offline Sync & State Layer
                              (IndexedDB + LocalStorage)
                                           |
+------------------------------------------v----------------------------------------+
|                                APPLICATION API LAYER                              |
|  Next.js Server API Routes & Middleware (RBAC, Rate Limiting, Audit Logging)       |
|  - /api/patients    - /api/pregnancies    - /api/anc-visits   - /api/screenings   |
|  - /api/referrals   - /api/sync           - /api/ai/chat      - /api/audit-logs   |
+-------------------+---------------------------------------+-----------------------+
                    |                                       |
+-------------------v-------------------+   +---------------v-----------------------+
|    CLINICAL RULE ENGINE (v1.0.4)      |   |      CONTROLLED AI & RAG ENGINE       |
|  - Severe Preeclampsia / HDP          |   |  - Vector Retriever (pgvector HNSW)   |
|  - Antepartum Bleeding (APH)          |   |  - Pre/Post Safety Guardrails         |
|  - Reduced Fetal Movements            |   |  - Role-Bound Tool Registry           |
|  - Membrane Rupture & Sepsis          |   |  - Official Pakistan MoNHSRC SOPs     |
|  * 100% Deterministic & Non-AI *      |   |  * Strict Zero-Diagnosis Policy *     |
+-------------------+-------------------+   +---------------+-----------------------+
                    |                                       |
+-------------------v---------------------------------------v-----------------------+
|                                PERSISTENCE TIER                                   |
|  PostgreSQL 16 with pgvector extension (Prisma ORM Normalized Data Model)         |
+-----------------------------------------------------------------------------------+
```

## 2. Multi-Role Access Control Model (RBAC)

| Role | Target Cadre | Core Allowed Workflows | Data Scope |
|---|---|---|---|
| `LHW` | Lady Health Worker / CMW | Register pregnancy, record ANC vitals, 7-danger screening, dispatch referral via 1122, offline sync | Assigned Union Council / Catchment |
| `SUPERVISOR` | Lady Health Supervisor (LHS) | District pregnancy registry, triage queue, referral closure tracking, overdue visits, AI briefings | Sub-district / Tehsil cohort |
| `CLINICIAN` | Hospital Medical Officer (DHQ/THQ) | Emergency referral queue, record clinical review, update admission/outcome | Facility referrals |
| `PROGRAM_MANAGER` | Provincial DG Health / Donors | Aggregated DHIS-2 indicators, ANC 4+ coverage, Rescue 1122 turnaround | Aggregated Provincial indicators |
| `ADMIN` | Health Informatics Admin | Rule engine versioning, facility directory, staff management, audit logs | System-wide |
