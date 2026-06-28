import { useEffect, useRef } from "react";

type Props = {
  text: string;
  className?: string;
  letterClassName?: string;
  radius?: number;
  strength?: number;
  /** Spring stiffness 0..1 (higher = snappier) */
  ease?: number;
  /** Whether the magnetic effect is active. Still disabled by prefers-reduced-motion. */
  enabled?: boolean;
};

export function MagneticTitle({
  text,
  className = "",
  letterClassName = "",
  radius = 160,
  strength = 0.45,
  ease = 0.18,
  enabled = true,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const letters = Array.from(
      container.querySelectorAll<HTMLSpanElement>("[data-letter]")
    );

    // Cache letter centers; recompute on resize/scroll only (no per-frame getBoundingClientRect)
    type S = { el: HTMLSpanElement; cx: number; cy: number; tx: number; ty: number; x: number; y: number };
    const state: S[] = letters.map((el) => ({ el, cx: 0, cy: 0, tx: 0, ty: 0, x: 0, y: 0 }));

    const measure = () => {
      for (const s of state) {
        // Reset transform to measure base position correctly
        const prev = s.el.style.transform;
        s.el.style.transform = "";
        const r = s.el.getBoundingClientRect();
        s.cx = r.left + r.width / 2 + window.scrollX;
        s.cy = r.top + r.height / 2 + window.scrollY;
        s.el.style.transform = prev;
      }
    };

    measure();

    if (prefersReduced || !enabled) {
      // Static, no animation, no listeners
      return;
    }

    let mouseX = -99999;
    let mouseY = -99999;
    let active = false;
    let running = false;
    let raf = 0;

    const r2 = radius * radius;

    const tick = () => {
      let needsMore = false;
      for (const s of state) {
        let targetX = 0;
        let targetY = 0;
        if (active) {
          const dx = s.cx - mouseX;
          const dy = s.cy - mouseY;
          const d2 = dx * dx + dy * dy;
          if (d2 < r2) {
            const dist = Math.sqrt(d2) || 0.0001;
            const force = (1 - dist / radius) * radius * strength;
            targetX = (dx / dist) * force;
            targetY = (dy / dist) * force;
          }
        }
        s.tx += (targetX - s.tx) * ease;
        s.ty += (targetY - s.ty) * ease;

        // Round to reduce subpixel repaints; stop when settled
        const nx = Math.round(s.tx * 100) / 100;
        const ny = Math.round(s.ty * 100) / 100;
        if (Math.abs(nx - s.x) > 0.01 || Math.abs(ny - s.y) > 0.01) {
          s.x = nx;
          s.y = ny;
          s.el.style.transform = `translate3d(${nx}px, ${ny}px, 0)`;
        }
        if (Math.abs(s.tx) > 0.05 || Math.abs(s.ty) > 0.05 || Math.abs(targetX) > 0.05) {
          needsMore = true;
        }
      }
      if (needsMore || active) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX + window.scrollX;
      mouseY = e.clientY + window.scrollY;
      active = true;
      start();
    };
    const onLeave = () => {
      active = false;
      start(); // let it spring back, then stop
    };

    const onResize = () => measure();

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("scroll", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onResize);
    };
  }, [text, radius, strength, ease, enabled]);

  const words = text.split(" ");
  return (
    <div
      ref={containerRef}
      className={`inline-flex flex-wrap justify-center items-center gap-x-[0.25em] gap-y-0 ${className}`}
      aria-label={text}
    >
      {words.map((word, wi) => (
        <span key={wi} className="inline-flex whitespace-nowrap">
          {Array.from(word).map((ch, i) => (
            <span
              key={i}
              data-letter
              aria-hidden="true"
              className={`inline-block will-change-transform select-none [backface-visibility:hidden] [transform:translate3d(0,0,0)] motion-reduce:!transform-none ${letterClassName}`}
            >
              {ch}
            </span>
          ))}
          {wi < words.length - 1 && (
            <span aria-hidden="true" className="inline-block w-[0.25em]" />
          )}
        </span>
      ))}
    </div>
  );
}
