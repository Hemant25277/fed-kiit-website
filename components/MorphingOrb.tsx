"use client";
import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

interface MorphingOrbProps {
  color1?: string;
  color2?: string;
  color3?: string;
  size?: number;
  speed?: number;
}

export default function MorphingOrb({
  color1 = "#F26522",
  color2 = "#8B5CF6",
  color3 = "#3B82F6",
  size = 300,
  speed = 1,
}: MorphingOrbProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef(0);
  const isInView = useInView(containerRef, { margin: "100px" });

  useEffect(() => {
    if (!isInView) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = size;
    canvas.height = size;

    const hex2rgb = (hex: string) => {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return { r, g, b };
    };

    const c1 = hex2rgb(color1);
    const c2 = hex2rgb(color2);
    const c3 = hex2rgb(color3);

    // Blob control points
    const N = 8; // number of bezier anchor points
    const BASE_R = size * 0.28;

    // Generate point on circle with noise offset
    const getPoints = (t: number, noiseOffset: number) => {
      const pts: { x: number; y: number }[] = [];
      const cx = size / 2;
      const cy = size / 2;
      for (let i = 0; i < N; i++) {
        const angle = (i / N) * Math.PI * 2;
        // Multiple sine waves for organic morphing
        const noise =
          Math.sin(angle * 2 + t * speed + noiseOffset) * 0.18 +
          Math.sin(angle * 3 - t * speed * 0.7 + noiseOffset * 1.3) * 0.12 +
          Math.sin(angle * 5 + t * speed * 0.5 + noiseOffset * 0.7) * 0.07;
        const r = BASE_R * (1 + noise);
        pts.push({ x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r });
      }
      return pts;
    };

    // Draw smooth closed curve through points
    const drawBlob = (pts: { x: number; y: number }[], t: number) => {
      ctx.beginPath();
      const len = pts.length;
      for (let i = 0; i < len; i++) {
        const curr = pts[i];
        const next = pts[(i + 1) % len];
        const mid = { x: (curr.x + next.x) / 2, y: (curr.y + next.y) / 2 };
        if (i === 0) ctx.moveTo(mid.x, mid.y);
        ctx.quadraticCurveTo(curr.x, curr.y, mid.x, mid.y);
      }
      ctx.closePath();
    };

    let t = 0;

    const animate = () => {
      ctx.clearRect(0, 0, size, size);

      // Layer 3: outermost glow blob
      const pts3 = getPoints(t, 2.1);
      drawBlob(pts3, t);
      const grad3 = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, BASE_R * 1.7);
      grad3.addColorStop(0, `rgba(${c3.r},${c3.g},${c3.b},0.07)`);
      grad3.addColorStop(1, "transparent");
      ctx.fillStyle = grad3;
      ctx.fill();

      // Layer 2: middle blob
      const pts2 = getPoints(t, 1.1);
      drawBlob(pts2, t);
      const grad2 = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, BASE_R * 1.3);
      grad2.addColorStop(0, `rgba(${c2.r},${c2.g},${c2.b},0.15)`);
      grad2.addColorStop(0.6, `rgba(${c2.r},${c2.g},${c2.b},0.06)`);
      grad2.addColorStop(1, "transparent");
      ctx.fillStyle = grad2;
      ctx.fill();

      // Layer 1: inner bright blob
      const pts1 = getPoints(t, 0);
      drawBlob(pts1, t);

      // Animated gradient fill — rotates over time
      const angle = t * 0.5;
      const gx1 = size / 2 + Math.cos(angle) * BASE_R * 0.5;
      const gy1 = size / 2 + Math.sin(angle) * BASE_R * 0.5;
      const gx2 = size / 2 - Math.cos(angle) * BASE_R * 0.5;
      const gy2 = size / 2 - Math.sin(angle) * BASE_R * 0.5;
      const grad1 = ctx.createLinearGradient(gx1, gy1, gx2, gy2);
      grad1.addColorStop(0, `rgba(${c1.r},${c1.g},${c1.b},0.85)`);
      grad1.addColorStop(0.5, `rgba(${c2.r},${c2.g},${c2.b},0.7)`);
      grad1.addColorStop(1, `rgba(${c3.r},${c3.g},${c3.b},0.85)`);
      ctx.fillStyle = grad1;
      ctx.fill();

      // Gloss highlight on top-left
      const glossGrad = ctx.createRadialGradient(
        size * 0.38, size * 0.35, 0,
        size * 0.38, size * 0.35, BASE_R * 0.7
      );
      glossGrad.addColorStop(0, "rgba(255,255,255,0.35)");
      glossGrad.addColorStop(0.5, "rgba(255,255,255,0.05)");
      glossGrad.addColorStop(1, "transparent");

      const pts1b = getPoints(t, 0);
      drawBlob(pts1b, t);
      ctx.fillStyle = glossGrad;
      ctx.fill();

      // Floating particles orbiting the blob
      for (let i = 0; i < 6; i++) {
        const particleAngle = t * (0.4 + i * 0.1) + (i / 6) * Math.PI * 2;
        const particleR = BASE_R * (1.35 + 0.15 * Math.sin(t + i * 1.2));
        const px = size / 2 + Math.cos(particleAngle) * particleR;
        const py = size / 2 + Math.sin(particleAngle) * particleR;
        const pSize = 2.5 + 1.5 * Math.sin(t * 2 + i);
        const colors = [c1, c2, c3, c1, c2, c3];
        const pc = colors[i];
        const pGrad = ctx.createRadialGradient(px, py, 0, px, py, pSize * 3);
        pGrad.addColorStop(0, `rgba(${pc.r},${pc.g},${pc.b},1)`);
        pGrad.addColorStop(1, "transparent");
        ctx.fillStyle = pGrad;
        ctx.beginPath();
        ctx.arc(px, py, pSize * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(px, py, pSize, 0, Math.PI * 2);
        ctx.fill();
      }

      t += 0.012;
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [isInView, color1, color2, color3, size, speed]);

  return (
    <div ref={containerRef} className="flex items-center justify-center">
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        style={{ width: size, height: size }}
      />
    </div>
  );
}
