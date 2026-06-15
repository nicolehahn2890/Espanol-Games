import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { registerSW } from 'virtual:pwa-register';
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/fredoka';
import './styles/tokens.css';
import './styles/base.css';
import './styles/animations.css';
import './styles/components.css';
import './styles/glossy.css';
import './styles/gummy.css';
// El script de gominolas se importa (en vez de cargarse como archivo estático
// en index.html) para que Vite lo empaquete con un hash en el nombre: así cada
// cambio invalida la caché del navegador/PWA automáticamente. Define
// window.GummyDecor como efecto secundario.
import './gummy-decorations.js';
import { router } from './router';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { unlockAudio } from './fx/audio';

// iOS exige un gesto del usuario para desbloquear el audio. Como ya no hay
// pantalla de inicio que lo haga, lo enganchamos al primer toque/click.
window.addEventListener('pointerdown', () => unlockAudio(), { once: true });

// autoUpdate recarga solo cuando llega una versión nueva; además forzamos una
// comprobación al volver a la app (importante en PWAs de iOS, que quedan
// suspendidas durante días) y cada hora.
registerSW({
  immediate: true,
  onRegisteredSW(_url, registration) {
    if (!registration) return;
    const check = () => void registration.update().catch(() => undefined);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') check();
    });
    setInterval(check, 60 * 60 * 1000);
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  </React.StrictMode>,
);

// Señal para el vigía de arranque de index.html: si esto se ejecuta, el bundle
// cargó y React montó; así el diagnóstico no salta en un arranque sano.
declare global {
  interface Window {
    __APP_BOOTED__?: boolean;
    GummyDecor?: {
      init: (options?: {
        scrollSelector?: string;
        rootSelector?: string;
        background?: boolean;
      }) => unknown;
    };
  }
}
window.__APP_BOOTED__ = true;
