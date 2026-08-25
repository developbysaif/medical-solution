# API Specification & Endpoints

All API endpoints require HTTPS, return standard JSON responses, and enforce server-side Role-Based Access Control (RBAC).

## Endpoints Summary

### 1. Patient & Pregnancy Registry
- `GET /api/patients` — List registered patients in authorized catchment.
- `POST /api/patients` — Register a new patient.
- `GET /api/pregnancies` — List active pregnancies with risk classifications.
- `POST /api/pregnancies` — Register a new pregnancy with LMP & EDD.

### 2. Antenatal Care & Danger Sign Screenings
- `GET /api/anc-visits?pregnancyId={id}` — Retrieve ANC visit history and vitals.
- `POST /api/anc-visits` — Record new ANC checkup (BP, weight, IFA, TT).
- `POST /api/screenings` — Submit 7-step danger sign screening.
- `POST /api/risk-evaluation` — Real-time deterministic risk evaluation.

### 3. Emergency Referrals & Loop Closure
- `GET /api/referrals` — Retrieve active referrals.
- `POST /api/referrals` — Dispatch emergency referral with Rescue 1122 linkage.
- `PATCH /api/referrals/:id` — Clinician update for referral outcome (`ARRIVED` / `COMPLETED`).

### 4. Offline Synchronization
- `POST /api/sync` — Batch processes offline mutation queue items and reconciles timestamps.

### 5. Controlled Decision-Support AI
- `POST /api/ai/chat` — Controlled RAG query endpoint with pre/post safety verification.

### 6. Governance & Compliance
- `GET /api/audit-logs` — Immutable compliance audit trail.
- `GET /api/data-quality` — Automated data quality integrity report.
