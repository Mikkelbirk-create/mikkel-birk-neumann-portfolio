import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface Dot {
  x: number;
  y: number;
  dx: number;
  dy: number;
  vx: number;
  vy: number;
  accent: boolean;
}

export function DotField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let frame = 0;
    let dots: Dot[] = [];
    let pointer = { x: -1000, y: -1000, active: false };
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio, 1.5);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gap = coarse ? 42 : 32;
      dots = [];
      let index = 0;
      for (let y = 20; y < rect.height; y += gap) {
        for (let x = 18; x < rect.width; x += gap) {
          dots.push({ x, y, dx: 0, dy: 0, vx: 0, vy: 0, accent: index % 29 === 0 });
          index += 1;
        }
      }
    };

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      context.clearRect(0, 0, rect.width, rect.height);
      dots.forEach((dot) => {
        if (!reduced && !coarse && pointer.active) {
          const px = dot.x + dot.dx - pointer.x;
          const py = dot.y + dot.dy - pointer.y;
          const distance = Math.hypot(px, py);
          if (distance < 135 && distance > 0) {
            const force = (1 - distance / 135) * 1.8;
            dot.vx += (px / distance) * force;
            dot.vy += (py / distance) * force;
          }
        }
        dot.vx += -dot.dx * 0.055;
        dot.vy += -dot.dy * 0.055;
        dot.vx *= 0.82;
        dot.vy *= 0.82;
        dot.dx += dot.vx;
        dot.dy += dot.vy;

        const distance = pointer.active ? Math.hypot(dot.x + dot.dx - pointer.x, dot.y + dot.dy - pointer.y) : 999;
        const nearby = Math.max(0, 1 - distance / 150);
        context.beginPath();
        context.fillStyle = dot.accent
          ? `rgba(168, 207, 33, ${0.35 + nearby * 0.45})`
          : `rgba(23, 24, 22, ${0.12 + nearby * 0.38})`;
        context.arc(dot.x + dot.dx, dot.y + dot.dy, dot.accent ? 2.2 : 1.45 + nearby, 0, Math.PI * 2);
        context.fill();
      });
      if (!reduced && !document.hidden) frame = requestAnimationFrame(draw);
    };

    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top, active: true };
      if (reduced && !frame) draw();
    };
    const leave = () => {
      pointer.active = false;
    };
    const keydown = (event: KeyboardEvent) => {
      const step = 34;
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
      event.preventDefault();
      pointer.active = true;
      if (pointer.x < 0) pointer = { x: canvas.clientWidth / 2, y: canvas.clientHeight / 2, active: true };
      if (event.key === "ArrowLeft") pointer.x -= step;
      if (event.key === "ArrowRight") pointer.x += step;
      if (event.key === "ArrowUp") pointer.y -= step;
      if (event.key === "ArrowDown") pointer.y += step;
    };
    const visibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden && !reduced) frame = requestAnimationFrame(draw);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("keydown", keydown);
    document.addEventListener("visibilitychange", visibility);
    resize();
    draw();
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      canvas.removeEventListener("keydown", keydown);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      className="dot-field"
      tabIndex={0}
      aria-label="Interactive dot field. Use arrow keys to move the interaction point."
    />
  );
}
