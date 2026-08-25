# LHW Maternal & Child Health Digital Toolkit — Pakistan

A production-grade, offline-first digital maternal & child healthcare decision-support and workflow platform engineered for Pakistan's frontline Lady Health Workers (LHWs), supervisors, clinicians, and health secretariats.

---

## 🚀 Key Modules & Capabilities

1. **5 User Portals**:
   - **LHW Mobile Field App** (`/app/lhw/dashboard`): Pregnancy registration, 7-step danger sign screening, ANC visit logger, Rescue 1122 ambulance dispatch, and offline sync.
   - **Supervisor / LHS Portal** (`/app/supervisor/dashboard`): District telemetry, emergency triage queue, LHW monitoring directory, and 1-click CSV reports.
   - **Clinician Emergency Desk** (`/app/clinician/dashboard`): Hospital labor ward triage, documented clinical reviews, and referral loop closure.
   - **Program Manager Portal** (`/app/program-manager/dashboard`): Policy-level DHIS-2 indicators, ANC 4+ coverage, and mortality reduction metrics.
   - **Admin & Governance Portal** (`/app/admin/clinical-rules` & `/app/admin/ai-pipeline`): Clinical rule versioning (v1.0.4), facility directory, audit logs, and AI RAG workbench.
2. **Deterministic Clinical Rule Engine (`lib/rules-engine.js`)**:
   - 100% deterministic evaluation of severe preeclampsia, antepartum bleeding, reduced fetal movements, and grand multiparity based on **Pakistan MoNHSRC Guidelines 2024** & **WHO ANC Guidelines**.
3. **Controlled AI Assistant with Strict Safety Guardrails (`lib/ai/controlled-assistant.js`)**:
   - Non-diagnostic workflow support, visit summarizer, supervisor briefings, and Urdu patient counseling scripts.
   - **100% Guardrail Interception**: Actively refuses diagnosis and medication prescription attempts.
4. **Offline-First Synchronization Engine (`lib/db/data-store.js` & `pipeline/vector-retriever.js`)**:
   - Full functionality when disconnected from the internet with local queuing and reconciliation.
5. **PostgreSQL & Prisma Data Model (`prisma/schema.prisma`)**:
   - Normalized relational schema with pgvector HNSW embedding index.

---

## 🛠️ Quick Start Guide

### Prerequisites
- Node.js v18+ or v20+
- PostgreSQL 15+ with `pgvector` (optional for local mock runner; docker-compose included)

### 1. Installation
```bash
git clone https://github.com/pakistan-mhealth/lhw-digital-toolkit.git
cd lhw-digital-toolkit
npm install
```

### 2. Environment Configuration
```bash
cp .env.example .env
```

### 3. Run Development Server
```bash
npm run dev
```
Open **`http://localhost:3000`** in your browser.

### 4. Run with Docker
```bash
docker-compose up --build
```

---

## 🧪 Testing
```bash
# Run unit & integration test suite
npm test
```

---

## 📜 Clinical Governance Disclaimer
> *"The AI does not become the source of medical truth. Approved national clinical guidance is the source of truth. The rule engine executes configured clinical logic, while the AI explains, summarizes, and assists. Qualified healthcare professionals remain responsible for all clinical decisions."*
