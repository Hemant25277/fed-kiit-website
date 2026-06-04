"use client";
import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

function project(p: Point3D, cx: number, cy: number, fov: number): { x: number; y: number; scale: number } {
  const z = p.z + fov;
  const scale = fov / z;
  return { x: cx + p.x * scale, y: cy + p.y * scale, scale };
}

function rotateY(p: Point3D, angle: number): Point3D {
  return {
    x: p.x * Math.cos(angle) - p.z * Math.sin(angle),
    y: p.y,
    z: p.x * Math.sin(angle) + p.z * Math.cos(angle),
  };
}

function rotateX(p: Point3D, angle: number): Point3D {
  return {
    x: p.x,
    y: p.y * Math.cos(angle) - p.z * Math.sin(angle),
    z: p.y * Math.sin(angle) + p.z * Math.cos(angle),
  };
}

export default function GlobeNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animRef = useRef(0);
  const isInView = useInView(containerRef, { margin: "0px 0px 200px 0px" });

  useEffect(() => {
    if (!isInView) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const size = Math.min(canvas.parentElement?.offsetWidth ?? 500, 500);
      canvas.width = size;
      canvas.height = size;
    };
    resize();
    window.addEventListener("resize", resize);

    // Generate globe lattice points
    const RADIUS = 180;
    const LATS = 14;
    const LONS = 24;
    const latticePoints: Point3D[] = [];
    for (let i = 0; i <= LATS; i++) {
      const lat = (i / LATS) * Math.PI - Math.PI / 2;
      for (let j = 0; j < LONS; j++) {
        const lon = (j / LONS) * 2 * Math.PI;
        latticePoints.push({
          x: RADIUS * Math.cos(lat) * Math.cos(lon),
          y: RADIUS * Math.sin(lat),
          z: RADIUS * Math.cos(lat) * Math.sin(lon),
        });
      }
    }

    // Highlighted "city" nodes  
    const NODES: Array<{ lat: number; lon: number; color: string; label: string }> = [
      { lat: 28.6, lon: 77.2,   color: "#F26522", label: "Delhi" },
      { lat: 22.5, lon: 88.4,   color: "#3B82F6", label: "Kolkata" },
      { lat: 19.1, lon: 72.9,   color: "#8B5CF6", label: "Mumbai" },
      { lat: 51.5, lon: -0.1,   color: "#10B981", label: "London" },
      { lat: 37.8, lon: -122.4, color: "#F59E0B", label: "SF" },
      { lat: 35.7, lon: 139.7,  color: "#EC4899", label: "Tokyo" },
      { lat: 1.3,  lon: 103.8,  color: "#06B6D4", label: "Singapore" },
    ];

    // Orbit ring angles (tilted planes)
    const RINGS = [
      { tiltX: 0.4, tiltZ: 0.0, color: "#F26522", speed: 0.6, r: RADIUS + 30 },
      { tiltX: 0.0, tiltZ: 0.6, color: "#3B82F6", speed: -0.4, r: RADIUS + 55 },
      { tiltX: 0.8, tiltZ: 0.3, color: "#8B5CF6", speed: 0.3, r: RADIUS + 80 },
    ];

    const nodeToPoint = (lat: number, lon: number, r = RADIUS): Point3D => {
      const latR = (lat * Math.PI) / 180;
      const lonR = (lon * Math.PI) / 180;
      return {
        x: r * Math.cos(latR) * Math.cos(lonR),
        y: r * Math.sin(latR),
        z: r * Math.cos(latR) * Math.sin(lonR),
      };
    };

    let t = 0;

    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      const cx = W / 2;
      const cy = H / 2;
      const FOV = 400;

      ctx.clearRect(0, 0, W, H);

      const rotY = t * 0.25;
      const rotX_base = 0.3;

      // Helper: transform a 3D point with current rotation
      const transform = (p: Point3D): Point3D => {
        let q = rotateY(p, rotY);
        q = rotateX(q, rotX_base);
        return q;
      };

      // ── Draw orbit rings ──────────────────────────────────────
      RINGS.forEach((ring) => {
        const SEGMENTS = 80;
        const orbitAngle = t * ring.speed;
        const pts: { x: number; y: number; scale: number; front: boolean }[] = [];

        for (let i = 0; i <= SEGMENTS; i++) {
          const a = (i / SEGMENTS) * 2 * Math.PI;
          let p: Point3D = {
            x: ring.r * Math.cos(a),
            y: ring.r * Math.sin(a) * Math.sin(ring.tiltX),
            z: ring.r * Math.sin(a) * Math.cos(ring.tiltX),
          };
          // apply orbit-own rotation around Y
          p = rotateY(p, orbitAngle);
          p = rotateY(p, ring.tiltZ);
          const q = transform(p);
          const proj = project(q, cx, cy, FOV);
          pts.push({ ...proj, front: q.z > 0 });
        }

        // Draw back half dim, front half bright
        [false, true].forEach((front) => {
          ctx.beginPath();
          let first = true;
          pts.forEach((pt) => {
            if (pt.front !== front) { first = true; return; }
            if (first) { ctx.moveTo(pt.x, pt.y); first = false; }
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.strokeStyle = front
            ? `${ring.color}90`
            : `${ring.color}25`;
          ctx.lineWidth = front ? 1.5 : 0.8;
          ctx.stroke();
        });

        // Orbiting dot on the ring
        const dotAngle = orbitAngle;
        let dotPt: Point3D = {
          x: ring.r * Math.cos(dotAngle),
          y: ring.r * Math.sin(dotAngle) * Math.sin(ring.tiltX),
          z: ring.r * Math.sin(dotAngle) * Math.cos(ring.tiltX),
        };
        dotPt = rotateY(dotPt, ring.tiltZ);
        const dotQ = transform(dotPt);
        const dotProj = project(dotQ, cx, cy, FOV);
        const dotR = 5 * dotProj.scale;

        const grd = ctx.createRadialGradient(dotProj.x, dotProj.y, 0, dotProj.x, dotProj.y, dotR * 3);
        grd.addColorStop(0, ring.color);
        grd.addColorStop(1, "transparent");
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(dotProj.x, dotProj.y, dotR * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(dotProj.x, dotProj.y, dotR, 0, Math.PI * 2);
        ctx.fill();
      });

      // ── Draw globe lattice ─────────────────────────────────────
      latticePoints.forEach((lp) => {
        const q = transform(lp);
        const { x: px, y: py, scale } = project(q, cx, cy, FOV);
        const isFront = q.z > -50;
        const r = 1.8 * scale;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fillStyle = isFront ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.07)";
        ctx.fill();
      });

      // ── Draw globe meridian/parallel lines (light) ─────────────
      for (let ring2 = 0; ring2 < 6; ring2++) {
        const lat = (ring2 / 6) * Math.PI - Math.PI / 2;
        const y3d = RADIUS * Math.sin(lat);
        const r3d = RADIUS * Math.cos(lat);
        ctx.beginPath();
        let firstPt = true;
        for (let j = 0; j <= 60; j++) {
          const lon = (j / 60) * 2 * Math.PI;
          let p: Point3D = { x: r3d * Math.cos(lon), y: y3d, z: r3d * Math.sin(lon) };
          const q = transform(p);
          const proj = project(q, cx, cy, FOV);
          const alpha = q.z > 0 ? 0.12 : 0.04;
          if (firstPt) { ctx.moveTo(proj.x, proj.y); firstPt = false; }
          else ctx.lineTo(proj.x, proj.y);
        }
        ctx.strokeStyle = `rgba(242,101,34,0.15)`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // ── Draw city nodes ────────────────────────────────────────
      NODES.forEach((node, ni) => {
        const base = nodeToPoint(node.lat, node.lon);
        const q = transform(base);
        const { x: px, y: py, scale } = project(q, cx, cy, FOV);
        const isFront = q.z > -30;
        if (!isFront) return;

        const pulse = 0.5 + 0.5 * Math.sin(t * 2 + ni * 1.1);
        const nr = 6 * scale * (1 + pulse * 0.4);

        // Glow halo
        const halo = ctx.createRadialGradient(px, py, 0, px, py, nr * 4);
        halo.addColorStop(0, `${node.color}80`);
        halo.addColorStop(1, "transparent");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(px, py, nr * 4, 0, Math.PI * 2);
        ctx.fill();

        // Dot
        ctx.fillStyle = node.color;
        ctx.beginPath();
        ctx.arc(px, py, nr, 0, Math.PI * 2);
        ctx.fill();

        // White core
        ctx.fillStyle = "white";
        ctx.beginPath();
        ctx.arc(px, py, nr * 0.35, 0, Math.PI * 2);
        ctx.fill();
      });

      // ── Draw arcing connection lines between nodes ─────────────
      for (let i = 0; i < NODES.length - 1; i++) {
        const a = nodeToPoint(NODES[i].lat, NODES[i].lon);
        const b = nodeToPoint(NODES[(i + 1) % NODES.length].lat, NODES[(i + 1) % NODES.length].lon);
        const qa = transform(a);
        const qb = transform(b);
        const pa = project(qa, cx, cy, FOV);
        const pb = project(qb, cx, cy, FOV);

        if (qa.z > -50 && qb.z > -50) {
          const grad = ctx.createLinearGradient(pa.x, pa.y, pb.x, pb.y);
          grad.addColorStop(0, `${NODES[i].color}80`);
          grad.addColorStop(1, `${NODES[(i + 1) % NODES.length].color}80`);

          // Arc progress based on time
          const progress = (Math.sin(t * 0.8 + i * 0.7) * 0.5 + 0.5);
          ctx.beginPath();
          ctx.moveTo(pa.x, pa.y);
          const midX = (pa.x + pb.x) / 2;
          const midY = (pa.y + pb.y) / 2 - 40 * progress;
          ctx.quadraticCurveTo(midX, midY, pa.x + (pb.x - pa.x) * progress, pa.y + (pb.y - pa.y) * progress);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.5;
          ctx.stroke();

          // Moving packet dot along the arc
          const ex = pa.x + (pb.x - pa.x) * progress;
          const ey = pa.y + (pb.y - pa.y) * progress - 40 * progress * (1 - progress) * 4;
          ctx.fillStyle = NODES[i].color;
          ctx.beginPath();
          ctx.arc(ex, ey, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // ── Globe core inner glow ─────────────────────────────────
      const centerGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, RADIUS * 0.6);
      centerGlow.addColorStop(0, "rgba(242,101,34,0.06)");
      centerGlow.addColorStop(1, "transparent");
      ctx.fillStyle = centerGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, RADIUS * 0.6, 0, Math.PI * 2);
      ctx.fill();

      t += 0.008;
      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [isInView]);

  return (
    <div ref={containerRef} className="flex items-center justify-center w-full">
      <canvas
        ref={canvasRef}
        className="w-full max-w-[500px] h-auto"
        style={{ imageRendering: "pixelated" }}
      />
    </div>
  );
}
