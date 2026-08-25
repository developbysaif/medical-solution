# Offline-First Architecture & Synchronization Engine

## 1. Frontline Operating Realities
Lady Health Workers in rural Pakistan frequently deliver antenatal care in areas with zero cellular connectivity. The platform provides a true offline-first architecture.

```
Frontline Action (Offline)
         │
         ▼
IndexedDB / Local Storage
         │
         ▼
Local Sync Queue (TEMP-XXXX IDs)
         │
  [Connectivity Returns]
         │
         ▼
Batch Sync POST /api/sync
         │
Reconciliation & Server Timestamp Assignment
         │
         ▼
PostgreSQL Production Storage
```

## 2. Sync Status Lifecycle
- `ONLINE`: Network active; changes persist directly to backend and local storage.
- `OFFLINE`: Network unavailable; mutations are queued locally in `sync_queue`.
- `SYNCING`: Background worker transmitting queued payload to `/api/sync`.
- `SYNC_COMPLETE`: All records reconciled; local queue cleared.
- `SYNC_FAILED`: Automatic exponential retry (up to 5 attempts).
