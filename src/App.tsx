import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useMetaStore } from '@/stores/useMetaStore';
import { requestPersistentStorage } from '@/db/db';
import { loadContent } from '@/content/loader';
import { AchievementToast } from '@/components/ui/AchievementToast';

// La capa de gominolas se pinta una sola vez (evita duplicados con el doble
// montaje de React.StrictMode en desarrollo).
let gummyInited = false;

export function App() {
  useEffect(() => {
    void useMetaStore.getState().init();
    void requestPersistentStorage();
    void loadContent().catch(() => {
      /* la pantalla que lo necesite reintentará */
    });
    // Tema Gummy: pinta el fondo de gominolas tras el primer render, cuando
    // #fx-root (.app-scroll) ya existe en el DOM.
    if (!gummyInited) {
      gummyInited = true;
      window.GummyDecor?.init({ scrollSelector: '.app-scroll' });
    }
  }, []);

  return (
    <>
      <div id="fx-root" className="app-scroll">
        <Outlet />
      </div>
      <canvas id="particle-canvas" />
      <AchievementToast />
    </>
  );
}
