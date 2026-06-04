"use client";
import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  type: "node" | "spark" | "fragment";
  life: number;
  maxLife: number;
}

const COLORS = ["#F26522", "#FF8A4C", "#3B82F6", "#8B5CF6", "#ffffff"];

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);



  useEffect(() => {
    function createParticle(width: number, height: number): Particle {
      const type = Math.random() < 0.5 ? "node" : Math.random() < 0.7 ? "spark" : "fragment";
      return {
        x: Math.random() * width,
        y: height + Math.random() * 100,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(Math.random() * 1.2 + 0.3),
        size: type === "node" ? Math.random() * 3 + 1.5 : Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.7 + 0.3,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        type,
        life: 0,
        maxLife: Math.random() * 300 + 200,
      };
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Init particles
    for (let i = 0; i < 80; i++) {
      const p = createParticle(canvas.width, canvas.height);
      p.y = Math.random() * canvas.height; // spread initially
      p.life = Math.random() * p.maxLife;
      particlesRef.current.push(p);
    }

    const draw = () => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Replenish
      while (particlesRef.current.length < 80) {
        particlesRef.current.push(createParticle(canvas.width, canvas.height));
      }

      particlesRef.current = particlesRef.current.filter((p) => {
        p.life += 1;
        if (p.life > p.maxLife) return false;

        p.x += p.vx;
        p.y += p.vy;

        const lifeRatio = p.life / p.maxLife;
        const alpha = p.opacity * (lifeRatio < 0.1 ? lifeRatio * 10 : lifeRatio > 0.85 ? (1 - lifeRatio) * 6.67 : 1);

        ctx.save();
        ctx.globalAlpha = alpha;

        if (p.type === "node") {
          // Glowing node
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
          grad.addColorStop(0, p.color);
          grad.addColorStop(1, "transparent");
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === "spark") {
          // Small line spark
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - p.vx * 8, p.y - p.vy * 8);
          ctx.stroke();
        } else {
          // Digital fragment - small square
          ctx.fillStyle = p.color;
          ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
        }

        ctx.restore();
        return true;
      });

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1]"
      style={{ opacity: 0.6 }}
    />
  );
}
