import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  life: number;
}

interface BubbleParticle {
  x: number;
  y: number;
  r: number;
  speedY: number;
  drift: number;
  opacity: number;
}

export default function OceanBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const particles: Particle[] = [];
    const bubbles: BubbleParticle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 2 + 0.5,
        speedY: -(Math.random() * 0.3 + 0.05),
        speedX: (Math.random() - 0.5) * 0.2,
        opacity: Math.random() * 0.5 + 0.1,
        life: Math.random(),
      });
    }

    for (let i = 0; i < 18; i++) {
      bubbles.push({
        x: Math.random() * window.innerWidth,
        y: window.innerHeight + Math.random() * window.innerHeight,
        r: Math.random() * 8 + 3,
        speedY: Math.random() * 0.6 + 0.2,
        drift: (Math.random() - 0.5) * 0.4,
        opacity: Math.random() * 0.35 + 0.1,
      });
    }

    let time = 0;

    const draw = () => {
      time += 0.005;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      grad.addColorStop(0, `rgba(1, 42, 74, 0.0)`);
      grad.addColorStop(0.4, `rgba(1, 42, 74, 0.0)`);
      grad.addColorStop(1, `rgba(1, 26, 46, 0.0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const rayCount = 6;
      for (let i = 0; i < rayCount; i++) {
        const baseX = (canvas.width / (rayCount - 1)) * i;
        const rayWidth = 90 + Math.sin(time * 0.7 + i) * 30;
        const rayOpacity = 0.04 + Math.sin(time + i * 1.2) * 0.025;

        const rayGrad = ctx.createLinearGradient(
          baseX,
          0,
          baseX + rayWidth * 0.3,
          canvas.height * 0.75,
        );
        rayGrad.addColorStop(0, `rgba(244, 235, 208, ${rayOpacity})`);
        rayGrad.addColorStop(0.5, `rgba(46, 196, 182, ${rayOpacity * 0.4})`);
        rayGrad.addColorStop(1, `rgba(1, 42, 74, 0)`);

        ctx.beginPath();
        ctx.moveTo(baseX - rayWidth / 2, 0);
        ctx.lineTo(baseX + rayWidth / 2, 0);
        ctx.lineTo(baseX + rayWidth * 1.5, canvas.height * 0.75);
        ctx.lineTo(baseX - rayWidth * 1.5, canvas.height * 0.75);
        ctx.closePath();
        ctx.fillStyle = rayGrad;
        ctx.fill();
      }

      particles.forEach((p, i) => {
        p.x += p.speedX + Math.sin(time + i) * 0.08;
        p.y += p.speedY;
        p.life += 0.002;

        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }

        const pulseOpacity = p.opacity * (0.6 + Math.sin(p.life * 4) * 0.4);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(46, 196, 182, ${pulseOpacity})`;
        ctx.fill();
      });

      bubbles.forEach((b) => {
        b.y -= b.speedY;
        b.x += b.drift + Math.sin(time * 1.5 + b.r) * 0.3;

        if (b.y < -30) {
          b.y = canvas.height + 30;
          b.x = Math.random() * canvas.width;
          b.r = Math.random() * 8 + 3;
        }

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(46, 196, 182, ${b.opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        const shimmerGrad = ctx.createRadialGradient(
          b.x - b.r * 0.3,
          b.y - b.r * 0.3,
          b.r * 0.05,
          b.x,
          b.y,
          b.r,
        );
        shimmerGrad.addColorStop(0, `rgba(248, 250, 252, ${b.opacity * 0.6})`);
        shimmerGrad.addColorStop(1, `rgba(46, 196, 182, 0)`);
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = shimmerGrad;
        ctx.fill();
      });

      drawCoralShapes(ctx, canvas.width, canvas.height, time);

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 1 }}
    />
  );
}

function drawCoralShapes(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
) {
  const corals = [
    { x: w * 0.05, scale: 0.8, hue: "46, 196, 182" },
    { x: w * 0.15, scale: 0.6, hue: "255, 127, 80" },
    { x: w * 0.85, scale: 0.7, hue: "46, 196, 182" },
    { x: w * 0.95, scale: 0.55, hue: "255, 127, 80" },
    { x: w * 0.5, scale: 0.5, hue: "46, 196, 182" },
  ];

  corals.forEach((c, i) => {
    const baseY = h;
    const sway = Math.sin(t * 0.8 + i) * 3;

    ctx.save();
    ctx.translate(c.x + sway, baseY);
    ctx.scale(c.scale, c.scale);

    for (let b = -1; b <= 1; b++) {
      const angle = (b * Math.PI) / 7;
      ctx.save();
      ctx.rotate(angle);

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(10 * b, -50, 5 * b, -80);
      ctx.strokeStyle = `rgba(${c.hue}, 0.25)`;
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(5 * b, -82, 5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${c.hue}, 0.2)`;
      ctx.fill();

      ctx.restore();
    }

    ctx.restore();
  });
}
