import React, { useEffect, useRef } from 'react';

// Objeto 3D del hero dibujado con Canvas 2D (proyección 3D hecha a mano).
// No usa WebGL ni librerías: funciona en cualquier navegador, aunque la aceleración gráfica esté apagada,
// y pesa unos pocos KB. Se puede arrastrar (con inercia), sigue al mouse y se pausa fuera de pantalla.

const PINK = [255, 22, 132];
const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// Rotación de un punto por ángulos de Euler (X, luego Y, luego Z).
function rot(p, rx, ry, rz) {
  let [x, y, z] = p;
  let c = Math.cos(rx), s = Math.sin(rx);
  [y, z] = [y * c - z * s, y * s + z * c];
  c = Math.cos(ry); s = Math.sin(ry);
  [x, z] = [x * c + z * s, -x * s + z * c];
  c = Math.cos(rz); s = Math.sin(rz);
  [x, y] = [x * c - y * s, x * s + y * c];
  return [x, y, z];
}

// Anillos: radio, grosor (en unidades), inclinación propia y velocidad de giro.
const RINGS = [
  { r: 1.85, w: 0.1, tilt: [1.25, 0.15, 0.3], speed: 0.11, kind: 'metal' },
  { r: 2.3, w: 0.064, tilt: [0.55, -0.5, -0.4], speed: -0.07, kind: 'metal' },
  { r: 1.55, w: 0.03, tilt: [Math.PI / 2.4, 0.2, 0], speed: 0.16, kind: 'pink' },
  { r: 2.75, w: 0.012, tilt: [1.0, 0.7, 0.2], speed: 0.03, kind: 'hair' },
];
const SEG = 96;
const R_SPHERE = 1.2;
const CAM = 7.5;

export default function OrbCanvas({ mobile, reduced, onReady }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let w = 0, h = 0, dpr = 1, unit = 1;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
      w = r.width; h = r.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      unit = Math.min(w, h) / 6.1; // toda la composición (anillo exterior incluido) entra siempre
      if (reduced) draw(0, 0);
    };

    // Polvo brillante que sube despacio (en espacio de cámara, no gira con el objeto).
    const dust = Array.from({ length: mobile ? 18 : 50 }, () => ({
      x: (Math.random() - 0.5) * 10, y: (Math.random() - 0.5) * 7, z: (Math.random() - 0.5) * 5,
      v: 0.05 + Math.random() * 0.1,
    }));

    const st = {
      yaw: 0.5, pitch: -0.12, vy: 0, vx: 0, drag: false, lx: 0, ly: 0,
      px: 0, py: 0, sx: 0, sy: 0, intro: reduced ? 1 : 0, t: 0, spins: RINGS.map(() => 0),
    };

    const project = (p, oy, scale) => {
      const z = p[2];
      const k = (CAM / (CAM - z)) * unit * scale;
      return { x: w / 2 + p[0] * k + st.sx * 10, y: h / 2 - (p[1] + oy) * k + st.sy * 6, z, k };
    };

    function draw(dt) {
      st.t += dt;
      const t = st.t;
      if (!reduced) {
        if (!st.drag) {
          st.yaw += st.vy + dt * 0.1;
          st.pitch = clamp(st.pitch + st.vx, -0.8, 0.8);
          st.vy *= Math.pow(0.12, dt);
          st.vx *= Math.pow(0.12, dt);
          st.pitch += (-0.12 - st.pitch) * (1 - Math.pow(0.5, dt));
        }
        const f = 1 - Math.pow(0.001, dt);
        st.sx += (st.px - st.sx) * f;
        st.sy += (st.py - st.sy) * f;
        if (st.intro < 1) st.intro = Math.min(1, st.intro + dt / 1.4);
        RINGS.forEach((r, i) => { st.spins[i] += dt * r.speed; });
      }
      const e = 1 - Math.pow(1 - st.intro, 3);
      const yaw = st.yaw + st.sx * 0.28;
      const pitch = st.pitch - st.sy * 0.2;
      const oy = reduced ? 0 : Math.sin(t * 0.6) * 0.07 + (1 - e) * 1.8;
      const scale = (mobile ? 0.92 : 1) * (0.8 + 0.2 * e);
      const world = (p) => rot(p, pitch, yaw, 0);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = e;

      const c = project([0, 0, 0], oy, scale);
      const sr = R_SPHERE * c.k;

      // Halo rosado de fondo
      const halo = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, sr * 3.4);
      halo.addColorStop(0, rgba(PINK, 0.32));
      halo.addColorStop(0.35, rgba(PINK, 0.08));
      halo.addColorStop(1, rgba(PINK, 0));
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Polvo
      ctx.globalCompositeOperation = 'lighter';
      const tw = 0.35 + Math.sin(t * 1.2) * 0.1;
      for (const d of dust) {
        if (!reduced) { d.y += d.v * dt; if (d.y > 3.5) d.y = -3.5; }
        const p = project([d.x, d.y, d.z], 0, 1);
        const r = Math.max(0.6, 0.028 * p.k);
        ctx.fillStyle = `rgba(255,90,165,${tw})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalCompositeOperation = 'source-over';

      // Segmentos de anillos y satélites, separados en "detrás" y "delante" de la esfera.
      const back = [], front = [];
      RINGS.forEach((ring, i) => {
        const pts = [];
        for (let s = 0; s <= SEG; s++) {
          const a = (s / SEG) * Math.PI * 2 + st.spins[i];
          const local = rot([Math.cos(a) * ring.r, Math.sin(a) * ring.r, 0], ring.tilt[0], ring.tilt[1], ring.tilt[2]);
          pts.push({ p: project(world(local), oy, scale), a });
        }
        for (let s = 0; s < SEG; s++) {
          const A = pts[s], B = pts[s + 1];
          const z = (A.p.z + B.p.z) / 2;
          (z < 0 ? back : front).push({ type: 'seg', ring, A: A.p, B: B.p, a: A.a, z });
        }
      });
      const sats = [
        { pos: [Math.cos(t * 0.32) * 2.35, Math.sin(t * 0.32) * 2.35 * 0.32, Math.sin(t * 0.32) * 0.6], r: 0.15, kind: 'pink' },
        { pos: [Math.cos(t * 0.21 + Math.PI) * 2.8, Math.sin((t * 0.21 + Math.PI) * 1.3) * 0.7, Math.sin(t * 0.21 + Math.PI) * 0.9], r: 0.1, kind: 'silver' },
        { pos: [Math.cos(t * 0.45 + 1.2) * 1.7, Math.sin(t * 0.45 + 1.2) * 1.1, Math.sin((t * 0.45 + 1.2) * 0.8) * 1.2], r: 0.05, kind: 'tiny' },
      ];
      for (const s of sats) {
        const p = project(world(s.pos), oy, scale);
        (p.z < 0 ? back : front).push({ type: 'sat', s, p, z: p.z });
      }
      back.sort((a, b) => a.z - b.z);
      front.sort((a, b) => a.z - b.z);

      const drawItem = (it) => {
        if (it.type === 'seg') {
          const { ring, A, B } = it;
          ctx.lineCap = 'round';
          ctx.lineWidth = Math.max(0.6, ring.w * (A.k + B.k) / 2);
          if (ring.kind === 'pink') ctx.strokeStyle = rgba(PINK, 0.95);
          else if (ring.kind === 'hair') ctx.strokeStyle = 'rgba(255,255,255,0.14)';
          else {
            // brillo metálico: claro donde mira a la luz (arriba a la izquierda), rosado abajo a la derecha
            const lx = (A.x - c.x) / sr, ly = (A.y - c.y) / sr;
            const l = clamp(0.5 + 0.5 * (-lx * 0.6 - ly * 0.8) / Math.max(1, Math.hypot(lx, ly)), 0, 1);
            const pk = clamp(0.5 + 0.5 * (lx * 0.7 + ly * 0.7) / Math.max(1, Math.hypot(lx, ly)), 0, 1);
            const base = 26 + l * l * 190;
            ctx.strokeStyle = `rgb(${Math.round(base + pk * pk * 120)},${Math.round(base * 0.98)},${Math.round(base * 1.05 + pk * pk * 40)})`;
          }
          ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
        } else {
          const { s, p } = it;
          const r = Math.max(1.2, s.r * p.k);
          if (s.kind === 'pink') {
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 4);
            g.addColorStop(0, rgba(PINK, 0.55)); g.addColorStop(1, rgba(PINK, 0));
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r * 4, 0, Math.PI * 2); ctx.fill();
            const b = ctx.createRadialGradient(p.x - r * 0.35, p.y - r * 0.35, 0, p.x, p.y, r);
            b.addColorStop(0, '#ffd0e6'); b.addColorStop(0.45, rgba(PINK, 1)); b.addColorStop(1, '#a3004f');
            ctx.fillStyle = b;
          } else if (s.kind === 'silver') {
            const b = ctx.createRadialGradient(p.x - r * 0.4, p.y - r * 0.4, 0, p.x, p.y, r);
            b.addColorStop(0, '#ffffff'); b.addColorStop(0.5, '#c9c9d3'); b.addColorStop(1, '#4b4b55');
            ctx.fillStyle = b;
          } else ctx.fillStyle = rgba(PINK, 1);
          ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
        }
      };

      back.forEach(drawItem);

      // Esfera de cromo oscuro
      const body = ctx.createRadialGradient(c.x - sr * 0.25, c.y - sr * 0.3, sr * 0.05, c.x, c.y, sr);
      body.addColorStop(0, '#34343f'); body.addColorStop(0.55, '#0c0c11'); body.addColorStop(1, '#000');
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.arc(c.x, c.y, sr, 0, Math.PI * 2); ctx.fill();
      ctx.save();
      ctx.beginPath(); ctx.arc(c.x, c.y, sr, 0, Math.PI * 2); ctx.clip();
      // reflejo rosado abajo a la derecha
      const pinkRef = ctx.createRadialGradient(c.x + sr * 0.55, c.y + sr * 0.7, 0, c.x + sr * 0.55, c.y + sr * 0.7, sr * 0.95);
      pinkRef.addColorStop(0, rgba(PINK, 0.65)); pinkRef.addColorStop(1, rgba(PINK, 0));
      ctx.fillStyle = pinkRef; ctx.fillRect(c.x - sr, c.y - sr, sr * 2, sr * 2);
      // meridianos tenues que giran con el objeto (dan la sensación de volumen al arrastrar)
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 1;
      for (let m = 0; m < 6; m++) {
        const a0 = (m / 6) * Math.PI;
        ctx.beginPath();
        let started = false;
        for (let s = 0; s <= 40; s++) {
          const v = (s / 40) * Math.PI - Math.PI / 2;
          const p = world([Math.cos(v) * Math.cos(a0) * R_SPHERE, Math.sin(v) * R_SPHERE, Math.cos(v) * Math.sin(a0) * R_SPHERE]);
          if (p[2] < 0) { started = false; continue; }
          const q = project(p, oy, scale);
          if (!started) { ctx.moveTo(q.x, q.y); started = true; } else ctx.lineTo(q.x, q.y);
        }
        ctx.stroke();
      }
      ctx.restore();
      // brillo especular y borde
      const spec = ctx.createRadialGradient(c.x - sr * 0.42, c.y - sr * 0.5, 0, c.x - sr * 0.42, c.y - sr * 0.5, sr * 0.28);
      spec.addColorStop(0, 'rgba(255,255,255,0.85)'); spec.addColorStop(0.3, 'rgba(255,255,255,0.25)'); spec.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = spec;
      ctx.beginPath(); ctx.arc(c.x - sr * 0.42, c.y - sr * 0.5, sr * 0.28, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(c.x, c.y, sr - 0.5, 0, Math.PI * 2); ctx.stroke();

      front.forEach(drawItem);
      ctx.globalAlpha = 1;
    }

    resize();
    const ro = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);
    window.addEventListener('resize', resize);

    // Interacción: el mouse inclina un poco el objeto; arrastrar lo gira con inercia.
    const onHover = (ev) => {
      if (ev.pointerType && ev.pointerType !== 'mouse') return;
      st.px = (ev.clientX / window.innerWidth) * 2 - 1;
      st.py = -((ev.clientY / window.innerHeight) * 2 - 1);
    };
    const onMove = (ev) => {
      if (!st.drag) return;
      const dx = ev.clientX - st.lx, dy = ev.clientY - st.ly;
      st.lx = ev.clientX; st.ly = ev.clientY;
      st.vy = dx * 0.006; st.vx = dy * 0.004;
      st.yaw += st.vy;
      st.pitch = clamp(st.pitch + st.vx, -0.8, 0.8);
    };
    const end = () => { if (st.drag) { st.drag = false; document.body.classList.remove('grabbing'); } };
    const onDown = (ev) => {
      if (reduced) return;
      st.drag = true; st.lx = ev.clientX; st.ly = ev.clientY; st.vy = st.vx = 0;
      document.body.classList.add('grabbing');
    };
    canvas.style.touchAction = 'pan-y';
    window.addEventListener('pointermove', onHover, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    window.addEventListener('blur', end);
    canvas.addEventListener('pointerdown', onDown);

    // Bucle de animación: se pausa cuando el hero no se ve o la pestaña está oculta.
    let raf = 0, last = 0, visible = true, readySent = false;
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) loop(); }) : null;
    io?.observe(canvas);
    function frame(now) {
      raf = 0;
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      draw(dt);
      if (!readySent) { readySent = true; onReady?.(); }
      if (visible && !document.hidden) loop(); else last = 0;
    }
    function loop() { if (!raf && !reduced) raf = requestAnimationFrame(frame); }
    const onVis = () => { if (!document.hidden) loop(); };
    document.addEventListener('visibilitychange', onVis);
    if (reduced) { draw(0); onReady?.(); } else loop();

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      ro?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onHover);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
      window.removeEventListener('blur', end);
      canvas.removeEventListener('pointerdown', onDown);
      document.removeEventListener('visibilitychange', onVis);
      document.body.classList.remove('grabbing');
    };
  }, [mobile, reduced, onReady]);

  return <canvas ref={ref} style={{ width: '100%', height: '100%', display: 'block' }} />;
}
