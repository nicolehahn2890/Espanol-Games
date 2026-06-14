import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
}

/**
 * Evita la «pantalla en blanco»: si cualquier pantalla lanza un error al
 * renderizar, mostramos una salida con un botón que limpia la caché y el
 * service worker y vuelve a cargar la app (útil sobre todo en la PWA de iOS).
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('ErrorBoundary atrapó un error:', error, info);
  }

  private async hardReset(): Promise<void> {
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      const regs = (await navigator.serviceWorker?.getRegistrations?.()) ?? [];
      await Promise.all(regs.map((r) => r.unregister()));
    } catch {
      /* da igual: recargamos de todos modos */
    } finally {
      location.reload();
    }
  }

  render(): ReactNode {
    if (!this.state.error) return this.props.children;
    return (
      <div
        style={{
          minHeight: '100dvh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          padding: 24,
          textAlign: 'center',
          color: '#fff',
          background: '#1d0a3e',
        }}
      >
        <div style={{ fontSize: 22, fontWeight: 800 }}>Algo se ha atascado</div>
        <p style={{ opacity: 0.85, maxWidth: 320, fontSize: 15 }}>
          La app ha tenido un problema. Recárgala para volver a jugar. No se pierde tu progreso.
        </p>
        <button
          onClick={() => void this.hardReset()}
          style={{
            padding: '12px 22px',
            borderRadius: 16,
            border: 'none',
            fontWeight: 800,
            fontSize: 16,
            color: '#fff',
            background: 'linear-gradient(180deg,#ffb340,#ff8a00)',
          }}
        >
          Recargar la app
        </button>
      </div>
    );
  }
}
