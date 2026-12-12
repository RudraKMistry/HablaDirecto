// PWA Client Service: Service Worker lifecycle, offline detection, and install prompts

let deferredPrompt = null;
const installListeners = new Set();
const onlineListeners = new Set();

/**
 * Register the Service Worker in supporting environments.
 */
export function registerServiceWorker() {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return Promise.resolve(null);
  }

  // Listen for beforeinstallprompt event
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    notifyInstallListeners(true);
  });

  // Listen for appinstalled event
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    notifyInstallListeners(false);
  });

  // Online / Offline state tracking
  window.addEventListener('online', () => notifyOnlineListeners(true));
  window.addEventListener('offline', () => notifyOnlineListeners(false));

  return navigator.serviceWorker.register('/sw.js', { scope: '/' })
    .then((registration) => {
      // Periodic check for SW updates
      registration.onupdatefound = () => {
        const installingWorker = registration.installing;
        if (installingWorker) {
          installingWorker.onstatechange = () => {
            if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
              // New content is available once current tabs close
              console.log('[PWA] New version ready for offline caching.');
            }
          };
        }
      };
      return registration;
    })
    .catch((err) => {
      console.warn('[PWA] Service Worker registration failed:', err);
      return null;
    });
}

function notifyInstallListeners(canInstall) {
  for (const listener of installListeners) {
    try {
      listener(canInstall);
    } catch {
      // Ignore listener error
    }
  }
}

function notifyOnlineListeners(isOnline) {
  for (const listener of onlineListeners) {
    try {
      listener(isOnline);
    } catch {
      // Ignore listener error
    }
  }
}

/**
 * Check if install prompt is currently available.
 */
export function getCanInstall() {
  return deferredPrompt !== null;
}

/**
 * Subscribe to install prompt availability.
 * @param {Function} callback (canInstall: boolean) => void
 * @returns {Function} unsubscribe
 */
export function subscribeInstallPrompt(callback) {
  installListeners.add(callback);
  return () => {
    installListeners.delete(callback);
  };
}

/**
 * Subscribe to online/offline network changes.
 * @param {Function} callback (isOnline: boolean) => void
 * @returns {Function} unsubscribe
 */
export function subscribeOnlineStatus(callback) {
  onlineListeners.add(callback);
  return () => {
    onlineListeners.delete(callback);
  };
}

/**
 * Trigger browser native install prompt if available.
 */
export async function promptPWAInstall() {
  if (!deferredPrompt) {
    return { outcome: 'unavailable' };
  }

  try {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    deferredPrompt = null;
    notifyInstallListeners(false);
    return { outcome };
  } catch (err) {
    console.warn('[PWA] Install prompt failed:', err);
    return { outcome: 'error' };
  }
}

/**
 * Returns true if app is running in standalone PWA mode.
 */
export function isStandaloneMode() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

/**
 * Purge all service worker caches and reload.
 */
export async function purgeCachesAndReload() {
  if (typeof window !== 'undefined' && 'caches' in window) {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
  }
  if ('serviceWorker' in navigator) {
    const registrations = await navigator.serviceWorker.getRegistrations();
    for (const reg of registrations) {
      await reg.unregister();
    }
  }
  window.location.reload();
}
