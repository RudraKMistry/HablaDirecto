import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { registerServiceWorker } from './services/pwaService'

// Initialize PWA Offline Service Worker only in production
if (import.meta.env.PROD) {
  registerServiceWorker();
} else if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
  // In development, unregister any active service worker so it doesn't intercept or break Vite HMR
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    for (const registration of registrations) {
      registration.unregister();
    }
  });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
