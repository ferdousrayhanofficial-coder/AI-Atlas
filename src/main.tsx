import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Ensure returning visitors automatically get the latest published build instead of stale SW cache
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  });

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => {
        for (const reg of registrations) {
          void reg.update();
        }
      })
      .catch(() => {
        // Ignore SW update check failures in restricted contexts
      });
  });
}

createRoot(document.getElementById('root')!).render(<App />);
