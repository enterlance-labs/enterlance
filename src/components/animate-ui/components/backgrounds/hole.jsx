import { useEffect, useRef } from "react";
import { useInView } from "motion/react";

const tau = Math.PI * 2;

// A perspective grid spiralling down into a tilted, flared tunnel.
function point(angle, t) {
  const r = 0.097 + t * t * 1.32;
  const a = angle + 1.45 * t;
  const x = r * Math.cos(a);
  const y = r * Math.sin(a);
  const depth = (0.063 - 0.021 * Math.sin(a)) * Math.exp(-t * t * 45);
  const ripple = 0.081 * t * Math.sin(2 * a + 3 * t + 0.5);
  return [x, 0.5 * y - 0.295 * x + depth + ripple - 0.025];
}

function drawMesh(ctx, size) {
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 0.67);
  glow.addColorStop(0, "#3732eb20");
  glow.addColorStop(0.21, "#4335fc88");
  glow.addColorStop(0.46, "#4d33ec28");
  glow.addColorStop(1, "#16109400");
  ctx.fillStyle = glow;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.save();
  ctx.rotate(-0.25);
  ctx.scale(1, 0.32);
  const flare = ctx.createRadialGradient(0, 0.13, 0, 0, 0.13, 0.6);
  flare.addColorStop(0, "#070619aa");
  flare.addColorStop(0.32, "#845bff88");
  flare.addColorStop(1, "#8426ff00");
  ctx.fillStyle = flare;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
  ctx.globalCompositeOperation = "lighter";

  const hue = ctx.createLinearGradient(-0.5, 0.12, 0.5, -0.12);
  hue.addColorStop(0, "#364be6");
  hue.addColorStop(0.23, "#608eff");
  hue.addColorStop(0.5, "#bdb9ff");
  hue.addColorStop(0.77, "#c678ff");
  hue.addColorStop(1, "#5724c6");
  ctx.strokeStyle = hue;
  ctx.lineWidth = 0.78 / size;

  for (let i = 0; i < 62; i++) {
    const t = i / 62;
    ctx.globalAlpha = Math.min(t * 9, 1) * (1 - t) ** 1.25;
    ctx.beginPath();
    for (let j = 0; j <= 200; j++) ctx.lineTo(...point((j * tau) / 200, t));
    ctx.stroke();
  }
  ctx.globalAlpha = 0.34;
  for (let i = 0; i < 110; i++) {
    ctx.beginPath();
    for (let j = 0; j <= 100; j++)
      ctx.lineTo(...point((i * tau) / 110, j / 100));
    ctx.stroke();
  }
}

function sizeCanvas(ctx, width, height) {
  const scale = Math.min(width, height * 1.7);
  ctx.canvas.width = width;
  ctx.canvas.height = height;
  ctx.setTransform(
    scale,
    0,
    0,
    Math.min(height * 1.25, scale),
    width / 2,
    height * 0.49,
  );
  return scale;
}

export function HoleBackground({ paused }) {
  const grid = useRef(null);
  const stars = useRef(null);
  const paint = useRef(null);
  const visible = useInView(grid);

  useEffect(() => {
    const mesh = grid.current.getContext("2d");
    const ctx = stars.current.getContext("2d");
    if (!mesh || !ctx) return;
    const particles = Array.from({ length: 950 }, () => ({
      angle: Math.random() * tau,
      t: Math.random(),
      size: (Math.random() ** 4 * 1.2 + 0.35) / 600,
      speed: Math.random() * 0.05 + 0.025,
      offset: (Math.random() - 0.5) ** 3 * 1.8,
    }));

    paint.current = (elapsed) => {
      ctx.clearRect(-1, -2, 2, 4);
      ctx.fillStyle = "#eeefff";
      for (const particle of particles) {
        particle.t = (particle.t + elapsed * particle.speed) % 1;
        const { angle, t, offset, size } = particle;
        const [x, y] = point(angle, t);
        ctx.globalAlpha = Math.sin(t * Math.PI);
        ctx.beginPath();
        ctx.arc(x, y + offset, size, 0, tau);
        ctx.fill();
      }
    };

    // The grid has its own layer. Only the small particles need frame updates.
    const resize = new ResizeObserver(([entry]) => {
      const dpi = Math.min(window.devicePixelRatio || 1, 2);
      const width = entry.contentRect.width * dpi;
      const height = entry.contentRect.height * dpi;
      if (!width || !height) return;
      drawMesh(mesh, sizeCanvas(mesh, width, height) / Math.sqrt(dpi));
      sizeCanvas(ctx, width, height);
      paint.current(0);
    });
    resize.observe(grid.current);
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || !paint.current) return;
    let last = performance.now();
    let frame;
    function animate(now) {
      if (now - last >= 1000 / 30) {
        paint.current(Math.min(now - last, 50) / 1000);
        last = now;
      }
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [paused, visible]);

  return (
    <div className="art" aria-hidden="true">
      <canvas ref={grid} />
      <canvas ref={stars} />
    </div>
  );
}
