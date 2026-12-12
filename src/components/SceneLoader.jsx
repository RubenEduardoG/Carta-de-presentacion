import React, { useCallback, useState } from 'react';
import OrbCanvas from './OrbCanvas.jsx';

// Objeto 3D del hero. Se dibuja con Canvas 2D (sin WebGL): carga al instante y funciona
// en cualquier navegador, incluso con la aceleración gráfica desactivada.
const media = (q) => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(q).matches;

function hasCanvas2D() {
  try {
    return !!document.createElement('canvas').getContext('2d');
  } catch {
    return false;
  }
}

export default function SceneLoader() {
  const [ok] = useState(() => hasCanvas2D());
  const [ready, setReady] = useState(false);
  const [mobile] = useState(() => media('(max-width: 767px)'));
  const [reduced] = useState(() => media('(prefers-reduced-motion: reduce)'));
  const onReady = useCallback(() => setReady(true), []);

  return (
    <div className="scene" aria-hidden="true">
      {/* Alternativa en CSS: se ve hasta el primer cuadro dibujado, o siempre si no hay canvas */}
      <div className={`orb-fallback${ok && ready ? ' off' : ''}`}>
        <i /><i /><i />
      </div>
      {ok && (
        <div className={`scene-canvas${ready ? ' on' : ''}`}>
          <OrbCanvas mobile={mobile} reduced={reduced} onReady={onReady} />
        </div>
      )}
    </div>
  );
}
