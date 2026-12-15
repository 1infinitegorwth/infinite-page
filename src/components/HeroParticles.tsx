"use client";
import { useEffect, useRef } from "react";

// Lemniscata (símbolo infinito) con partículas que la recorren.
export default function HeroParticles({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, visible = true;
    const mouse = { x: -9999, y: -9999 };
    const onMove = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const N = 1400;
    const parts = Array.from({ length: N }, () => ({
      t: Math.random() * Math.PI * 2,
      speed: 0.0009 + Math.random() * 0.0022,
      off: (Math.random() - 0.5) * (Math.random() < 0.85 ? 0.06 : 0.22),
      size: Math.random() < 0.92 ? 0.6 + Math.random() * 0.9 : 1.6 + Math.random() * 1.4,
      a: 0.15 + Math.random() * 0.55,
      dx: 0, dy: 0,
    }));

    const point = (t: number, off: number) => {
      const s = Math.sin(t), c = Math.cos(t), d = 1 + s * s;
      const x = c / d, y = (s * c) / d;
      // normal aproximada para dispersar las partículas alrededor del trazo
      const t2 = t + 0.001, s2 = Math.sin(t2), c2 = Math.cos(t2), d2 = 1 + s2 * s2;
      const dx = c2 / d2 - x, dy = (s2 * c2) / d2 - y, len = Math.hypot(dx, dy) || 1;
      const scale = w * 0.48;
      return [w / 2 + (x - (dy / len) * off) * scale, h / 2 + (y + (dx / len) * off) * scale * 1.15];
    };

    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      // trazo base muy tenue
      ctx.beginPath();
      for (let i = 0; i <= 400; i++) {
        const [x, y] = point((i / 400) * Math.PI * 2, 0);
        if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      }
      ctx.strokeStyle = "rgba(175,193,197,0.07)";
      ctx.lineWidth = Math.max(10, w * 0.012);
      ctx.stroke();
      ctx.strokeStyle = "rgba(175,193,197,0.28)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      for (const p of parts) {
        if (!reduce) p.t += p.speed;
        const [bx, by] = point(p.t, p.off);
        // repulsión suave del cursor
        const mx = bx + p.dx - mouse.x, my = by + p.dy - mouse.y, dist = Math.hypot(mx, my), R = 140;
        if (dist < R && dist > 0) { const f = (1 - dist / R) * 6; p.dx += (mx / dist) * f; p.dy += (my / dist) * f; }
        p.dx *= 0.92; p.dy *= 0.92;
        const x = bx + p.dx, y = by + p.dy;
        ctx.fillStyle = `rgba(200,214,218,${p.a * 0.75})`;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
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
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener("pointermove", onMove); document.removeEventListener("pointerleave", onLeave); };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
