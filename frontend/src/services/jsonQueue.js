import localforage from 'localforage';
import { eGovApiService } from './egovApi';

// Initialize the local cache and queue
localforage.config({
  name: 'eAgapayOfflineQueue',
  storeName: 'documents_queue'
});

const CACHE_STORE = localforage.createInstance({ name: 'eAgapayCache' });

export const jsonQueueService = {
  /**
   * Caching Mechanism: Deduplication
   * Stores the extracted JSON data tied to a specific document hash/name.
   */
  cacheExtractionResult: async (imageHash, jsonData) => {
    try {
      await CACHE_STORE.setItem(imageHash, jsonData);
    } catch (error) {
      console.error('Failed to cache data:', error);
    }
  },

  /**
   * Caching Mechanism: Retrieval
   * Checks if we already extracted this exact document.
   */
  getCachedExtraction: async (imageHash) => {
    try {
      return await CACHE_STORE.getItem(imageHash);
    } catch (error) {
      return null;
    }
  },

  /**
   * Offline Queue: Enqueue Document
   * Saves the application payload locally if offline.
   */
  enqueueApplication: async (applicationPayload) => {
    try {
      const id = `queue_${Date.now()}`;
      await localforage.setItem(id, applicationPayload);
      console.log('Application queued for offline sync:', id);
    } catch (error) {
      console.error('Failed to enqueue application:', error);
    }
  },

  /**
   * Offline Queue: Sync
   * Called when navigator.onLine becomes true. Flushes the queue to the backend.
   */
  syncQueue: async () => {
    try {
      const keys = await localforage.keys();
      for (const key of keys) {
        if (key.startsWith('queue_')) {
          const payload = await localforage.getItem(key);
          
          // Attempt to sync (e.g. submit application to Firestore/Backend)
          console.log(`Syncing queued item ${key}...`, payload);
          // TODO: await backendService.submitApplication(payload);

          // On success, remove from local queue
          await localforage.removeItem(key);
        }
      }
    } catch (error) {
      console.error('Queue sync failed:', error);
    }
  }
};

// Auto-sync when connection is restored
window.addEventListener('online', () => {
  console.log('Network connected. Starting queue sync...');
  jsonQueueService.syncQueue();
});
