import { useEffect, useRef, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useMetaStore } from '@/stores/useMetaStore';
import { requestPersistentStorage } from '@/db/db';
import { loadContent } from '@/content/loader';
import { unlockAudio, sfx } from '@/fx/audio';
import { AchievementToast } from '@/components/ui/AchievementToast';
import { LogoBubble } from '@/components/ui/Icon';

export function App() {
  const metaReady = useMetaStore((s) => s.ready);
  const [entered, setEntered] = useState(false);
  const gummyReady = useRef(false);

  useEffect(() => {
    void useMetaStore.getState().init();
    void requestPersistentStorage();
    void loadContent().catch(() => {
      /* la pantalla que lo necesite reintentará */
    });
  }, []);

  // Tema Gummy: pinta el fondo de gominolas una vez que #fx-root (.app-scroll)
  // existe en el DOM, es decir, tras salir del splash.
  useEffect(() => {
    if (!entered || gummyReady.current) return;
    gummyReady.current = true;
    window.GummyDecor?.init({ scrollSelector: '.app-scroll' });
  }, [entered]);

  if (!entered) {
    return (
      <div
        className="splash"
        // onClick (no pointerdown): evita que el mismo toque atraviese el
        // splash y pulse la baldosa que queda debajo
        onClick={() => {
          unlockAudio();
          sfx('cardPlay');
          setEntered(true);
        }}
      >
        <motion.div
          className="splash-logo"
          initial={{ scale: 0, rotate: -25 }}
          animate={{ scale: 1, rotate: -8 }}
          transition={{ type: 'spring', stiffness: 240, damping: 14 }}
        >
          <LogoBubble size={118} />
        </motion.div>
        <motion.h1
          className="home-title"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <span className="brand es-brand-text">Juegos de Español</span>
        </motion.h1>
        <span className="splash-hint">{metaReady ? '¡Toca para jugar!' : 'Cargando…'}</span>
      </div>
    );
  }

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
