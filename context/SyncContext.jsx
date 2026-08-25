'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

import { dataStore } from '@/lib/db/data-store';












const SyncContext = createContext(undefined);

export function SyncProvider({ children }) {
  const [syncStatus, setSyncStatus] = useState('ONLINE');
  const [simulateOffline, setSimulateOffline] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [pendingCount, setPendingCount] = useState(0);
  const [syncQueue, setSyncQueue] = useState([]);
  const [lastSyncTime, setLastSyncTime] = useState(new Date().toISOString());

  // Refresh queue count
  const refreshQueue = () => {
    const queue = dataStore.getSyncQueue();
    setSyncQueue(queue);
    setPendingCount(queue.length);
  };

  useEffect(() => {
    refreshQueue();
    const interval = setInterval(refreshQueue, 3000);
    return () => clearInterval(interval);
  }, []);

  const toggleNetworkSimulation = () => {
    const newOffline = !simulateOffline;
    setSimulateOffline(newOffline);
    setIsOnline(!newOffline);
    setSyncStatus(newOffline ? 'OFFLINE' : 'ONLINE');
  };

  const triggerSync = async () => {
    if (simulateOffline) {
      setSyncStatus('SYNC_FAILED');
      return;
    }

    setSyncStatus('SYNCING');
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Resolve queue items
    dataStore.clearSyncQueue();
    refreshQueue();
    setLastSyncTime(new Date().toISOString());
    setSyncStatus('SYNC_COMPLETE');

    setTimeout(() => {
      setSyncStatus('ONLINE');
    }, 2500);
  };

  return (
    <SyncContext.Provider
      value={{
        syncStatus,
        isOnline,
        pendingCount,
        syncQueue,
        lastSyncTime,
        toggleNetworkSimulation,
        triggerSync,
        simulateOffline,
      }}
    >
      {children}
    </SyncContext.Provider>
  );
}

export function useSync() {
  const context = useContext(SyncContext);
  if (!context) {
    throw new Error('useSync must be used within a SyncProvider');
  }
  return context;
}
