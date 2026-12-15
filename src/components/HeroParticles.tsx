"use client";
import { useEffect, useRef } from "react";

// Símbolo infinito formado por una cinta de hilos finos que ondulan despacio,
// con destellos de luz que recorren el trazo. Reacciona al cursor con una leve inclinación.
export default function HeroParticles({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, visible = true, time = 0;

    // inclinación suavizada según el cursor
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      tilt.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      tilt.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const STRANDS = 46;
    const SEG = 260;
    const comets = [
      { t: 0, speed: 0.0042, len: 0.9 },
      { t: Math.PI, speed: 0.0042, len: 0.6 },
    ];

    // punto de la lemniscata de Bernoulli; k desplaza cada hilo dentro de la cinta
    const point = (t: number, k: number) => {
      const s = Math.sin(t), c = Math.cos(t), d = 1 + s * s;
      let x = c / d, y = (s * c) / d;
      const wave = Math.sin(t * 2 + time * 0.6 + k * 3) * 0.5 + Math.sin(t * 3 - time * 0.4) * 0.5;
      const spread = k * (0.055 + 0.03 * wave);
      // normal aproximada
      const e = 0.002, s2 = Math.sin(t + e), c2 = Math.cos(t + e), d2 = 1 + s2 * s2;
      const dx = c2 / d2 - x, dy = (s2 * c2) / d2 - y, l = Math.hypot(dx, dy) || 1;
      x += (-dy / l) * spread;
      y += (dx / l) * spread;
      // profundidad: el hilo "rota" levemente en 3D con la inclinación
      const z = Math.sin(t) * 0.5 + k * 0.4;
      const sx = w * 0.46, sy = w * 0.46 * 1.12;
      return [w / 2 + x * sx + z * tilt.x * 26, h / 2 + y * sy + z * tilt.y * 18];
    };

    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      tilt.x += (tilt.tx - tilt.x) * 0.04;
      tilt.y += (tilt.ty - tilt.y) * 0.04;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      // cinta de hilos: los centrales más luminosos
      for (let i = 0; i < STRANDS; i++) {
        const k = i / (STRANDS - 1) - 0.5;
        const a = 0.05 + (1 - Math.abs(k) * 2) * 0.11;
        ctx.beginPath();
        for (let j = 0; j <= SEG; j++) {
          const [x, y] = point((j / SEG) * Math.PI * 2, k);
          if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        }
        ctx.strokeStyle = `rgba(175,193,197,${a})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      // destellos con estela que recorren el centro de la cinta
      for (const c of comets) {
        if (!reduce) c.t += c.speed;
        const steps = 160;
        for (let j = 0; j < steps; j++) {
          const tt = c.t - (j / steps) * c.len;
          const [x1, y1] = point(tt, 0);
          const [x2, y2] = point(tt - c.len / steps, 0);
          const f = 1 - j / steps;
          ctx.beginPath();
          ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
          ctx.strokeStyle = `rgba(235,244,246,${f * f * 0.85})`;
          ctx.lineWidth = 0.6 + f * 2.2;
          ctx.lineCap = "round";
          ctx.stroke();
        }
        const [hx, hy] = point(c.t, 0);
        const g = ctx.createRadialGradient(hx, hy, 0, hx, hy, 34);
        g.addColorStop(0, "rgba(235,244,246,0.45)");
        g.addColorStop(1, "rgba(235,244,246,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(hx, hy, 34, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      if (!reduce) time += 0.008;
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    const ro = new ResizeObserver(() => { resize(); if (reduce) draw(); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener("pointermove", onMove); };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
