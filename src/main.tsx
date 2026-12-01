import './index.css';
import { createRoot } from 'react-dom/client';

import App from './App.tsx';

// After a deploy, open tabs can request chunks that no longer exist. Reload once to pick up the new build.
window.addEventListener('vite:preloadError', (event) => {
  if (sessionStorage.getItem('chunkReloaded')) return;

  event.preventDefault();
  sessionStorage.setItem('chunkReloaded', 'true');
  window.location.reload();
});

window.addEventListener('load', () => {
  setTimeout(() => sessionStorage.removeItem('chunkReloaded'), 10000);
});

createRoot(document.getElementById('root')!).render(<App />);
