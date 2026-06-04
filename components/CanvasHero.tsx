"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const TOTAL_FRAMES = 70;

// ── Per-frame hold durations (ms) ─────────────────────────────────────────
// Total ≈ 9.5 s. Tighter timings so cross-fade blending is imperceptible:
//   Frames  0-9   → slow cinematic open   (~120ms each →  1.2s)
//   Frames 10-24  → medium ramp-up        (~ 80ms each →  1.2s)
//   Frames 25-44  → fast-forward peak     (~ 45ms each →  0.9s)  ← ~22 fps
//   Frames 45-54  → ease back             (~ 90ms each →  0.9s)
//   Frames 55-69  → dramatic final reveal (~170ms each →  2.6s)
// ──────────────────────────────────────────────────────────────────────────
function getFrameDuration(frameIndex: number): number {
  if (frameIndex < 10)  return 120;  // slow open
  if (frameIndex < 25)  return 80;   // medium ramp-up
  if (frameIndex < 45)  return 45;   // fast-forward  (~22 fps)
  if (frameIndex < 55)  return 90;   // ease back
  return 170;                         // dramatic final
}

// Build a cumulative timestamp table so we know exactly when each frame fires
const FRAME_TIMES: number[] = [];
let _t = 0;
for (let i = 0; i < TOTAL_FRAMES; i++) {
  FRAME_TIMES.push(_t);
  _t += getFrameDuration(i);
}
const TOTAL_DURATION = _t; // ~9 500 ms

const heroPhases = [
  {
    range: [0, 0.22],
    title: "Where Ideas Begin",
    subtitle: "Every startup starts with a spark.",
    showCTA: false,
  },
  {
    range: [0.22, 0.47],
    title: "Powered By Innovation",
    subtitle: "Mentorship. Collaboration. Execution.",
    showCTA: false,
  },
  {
    range: [0.47, 0.72],
    title: "Building Future Founders",
    subtitle: "Transforming ideas into scalable ventures.",
    showCTA: false,
  },
  {
    range: [0.72, 1.0],
    title: "FED KIIT",
    subtitle: "Federation of Entrepreneurship Development",
    showCTA: true,
  },
];

export default function CanvasHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const animFrameRef = useRef(0);
  const startTimeRef = useRef<number | null>(null);
  const lastDrawnFrame = useRef(-1);

  const [activePhase, setActivePhase] = useState(0);
  const [phaseVisible, setPhaseVisible] = useState(true);
  const [finished, setFinished] = useState(false);
  const [allLoaded, setAllLoaded] = useState(false);
  const lastPhaseRef = useRef(0);

  const isInView = useInView(containerRef, { margin: "0px 0px 500px 0px" });

  // ── Draw with cross-fade blend between two frames ──────────────────────
  // blend = 0 → only frameA; blend = 1 → only frameB (fully next frame)
  const drawBlended = useCallback((idxA: number, idxB: number, blend: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const imgA = imagesRef.current[idxA];
    const imgB = imagesRef.current[idxB];
    if (!imgA || !imgA.complete || imgA.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = imgA.naturalWidth;
    const ih = imgA.naturalHeight;
    const scale = Math.min(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) / 2;
    const dy = (ch - dh) / 2;

    // Paint background
    ctx.fillStyle = "#050816";
    ctx.fillRect(0, 0, cw, ch);

    // Draw current frame at full opacity
    ctx.globalAlpha = 1;
    ctx.drawImage(imgA, dx, dy, dw, dh);

    // Cross-fade next frame on top — smooth eased blend
    if (blend > 0 && imgB && imgB.complete && imgB.naturalWidth > 0) {
      // ease the blend so the transition accelerates naturally
      const eased = blend * blend * (3 - 2 * blend); // smoothstep
      ctx.globalAlpha = eased;
      ctx.drawImage(imgB, dx, dy, dw, dh);
    }

    ctx.globalAlpha = 1; // always reset
  }, []);

  // Convenience: draw a single frame with no blending
  const drawFrame = useCallback((frameIdx: number) => {
    drawBlended(frameIdx, frameIdx, 0);
  }, [drawBlended]);

  // ── Canvas resize ────────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (lastDrawnFrame.current >= 0) drawFrame(lastDrawnFrame.current);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [drawFrame]);

  // ── Preload all frames ───────────────────────────────────────────────────
  useEffect(() => {
    imagesRef.current = [];
    let count = 0;
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `/frames/ezgif-frame-${String(i).padStart(3, "0")}.jpg`;
      const done = () => { count++; if (count === TOTAL_FRAMES) setAllLoaded(true); };
      img.onload = done;
      img.onerror = done;
      imagesRef.current.push(img);
    }
  }, []);

  // ── Main playback loop ───────────────────────────────────────────────────
  useEffect(() => {
    if (!allLoaded || !isInView) return;

    let cancelled = false;

    const loop = (timestamp: number) => {
      if (cancelled) return;

      // Initialise start time on first tick
      if (startTimeRef.current === null) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;

      if (elapsed >= TOTAL_DURATION) {
        // Finished — hold on last frame, no blending needed
        drawFrame(TOTAL_FRAMES - 1);
        lastDrawnFrame.current = TOTAL_FRAMES - 1;
        setFinished(true);
        return;
      }

      // ── Binary-search: find current frame index ───────────────────────────
      let lo = 0, hi = TOTAL_FRAMES - 1;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (FRAME_TIMES[mid] <= elapsed) lo = mid;
        else hi = mid - 1;
      }
      const frameIdx = lo;
      const nextIdx = Math.min(frameIdx + 1, TOTAL_FRAMES - 1);

      // ── Compute blend factor ──────────────────────────────────────────────
      const frameStart = FRAME_TIMES[frameIdx];
      const frameEnd = nextIdx < TOTAL_FRAMES ? FRAME_TIMES[nextIdx] : TOTAL_DURATION;
      const frameDuration = frameEnd - frameStart;
      const blend = frameDuration > 0 ? (elapsed - frameStart) / frameDuration : 0;

      // ── Draw ──────────────────────────────────────────────────────────────
      drawBlended(frameIdx, nextIdx, blend);

      // ── Phase detection ──────────────────────────────────────────────────
      if (frameIdx !== lastDrawnFrame.current) {
        lastDrawnFrame.current = frameIdx;
        const progress = frameIdx / (TOTAL_FRAMES - 1);
        let newPhase = 0;
        for (let i = 0; i < heroPhases.length; i++) {
          if (progress >= heroPhases[i].range[0]) newPhase = i;
        }
        if (newPhase !== lastPhaseRef.current) {
          setPhaseVisible(false);
          setTimeout(() => {
            setActivePhase(newPhase);
            lastPhaseRef.current = newPhase;
            setPhaseVisible(true);
          }, 220);
        }
      }

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);
    return () => {
      cancelled = true;
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [allLoaded, isInView, drawFrame, drawBlended]);

  const phase = heroPhases[activePhase];

  return (
    <div ref={containerRef} className="relative h-screen w-full" id="hero" style={{ background: "#050816" }}>
      {/* Canvas — fills 100% of the viewport */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 0, willChange: "transform" }}
      />

      {/* Subtle vignette — dark edges, clear centre */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 55%, rgba(5,8,22,0.55) 100%)",
          zIndex: 1,
        }}
      />

      {/* Bottom fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #050816)",
          zIndex: 2,
        }}
      />

      {/* Animated text overlay */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        style={{ zIndex: 3 }}
      >
        <motion.div
          animate={{ opacity: phaseVisible ? 1 : 0, y: phaseVisible ? 0 : 18 }}
          transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Label */}
          <div className="section-label mb-4">
            {activePhase === 3
              ? "Federation of Entrepreneurship Development"
              : "FED KIIT"}
          </div>

          {/* Main heading */}
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 leading-tight"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              textShadow: "0 0 80px rgba(0,0,0,0.9)",
            }}
          >
            {activePhase === 3 ? (
              <span className="gradient-text-orange">{phase.title}</span>
            ) : (
              <span className="text-white">{phase.title}</span>
            )}
          </h1>

          {/* Subtitle */}
          <p
            className="text-fed-text-secondary text-lg md:text-xl max-w-lg mx-auto mb-8"
            style={{ textShadow: "0 2px 20px rgba(0,0,0,0.9)" }}
          >
            {phase.subtitle}
          </p>

          {/* CTA — spring-bounce entrance after animation ends */}
          <AnimatePresence>
            {phase.showCTA && finished && (
              <motion.a
                href="#domains"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#domains')?.scrollIntoView({ behavior: 'smooth' });
                }}
                key="cta"
                initial={{ opacity: 0, scale: 0.85, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
                className="btn-primary inline-block text-base"
              >
                <span>Join The Ecosystem</span>
              </motion.a>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Scroll indicator — fades in after playback ends */}
      <AnimatePresence>
        {finished && (
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
            style={{ zIndex: 4 }}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
          >
            <div className="relative">
              <div
                className="w-5 h-5 rounded-full bg-fed-orange"
                style={{ boxShadow: "0 0 12px #F26522, 0 0 30px #F26522" }}
              />
              <div className="absolute inset-0 w-5 h-5 rounded-full bg-fed-orange/40 animate-ping" />
              <div className="absolute -inset-3 rounded-full border border-fed-orange/30 animate-pulse-node" />
              <div
                className="absolute -inset-6 rounded-full border border-fed-orange/15 animate-pulse-node"
                style={{ animationDelay: "0.5s" }}
              />
            </div>
            <span className="text-xs text-fed-text-secondary tracking-widest uppercase">
              Scroll
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
