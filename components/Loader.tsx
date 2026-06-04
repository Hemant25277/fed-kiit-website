"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TOTAL_FRAMES = 70;

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const loadedRef = useRef(0);

  useEffect(() => {
    let cancelled = false;
    const images: HTMLImageElement[] = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const num = String(i).padStart(3, "0");
      img.src = `/frames/ezgif-frame-${num}.jpg`;
      img.onload = () => {
        if (cancelled) return;
        loadedRef.current += 1;
        const pct = Math.round((loadedRef.current / TOTAL_FRAMES) * 100);
        setProgress(pct);
        if (loadedRef.current === TOTAL_FRAMES) {
          setTimeout(() => {
            if (!cancelled) setDone(true);
          }, 600);
        }
      };
      img.onerror = () => {
        if (cancelled) return;
        loadedRef.current += 1;
        const pct = Math.round((loadedRef.current / TOTAL_FRAMES) * 100);
        setProgress(pct);
        if (loadedRef.current === TOTAL_FRAMES) {
          setTimeout(() => {
            if (!cancelled) setDone(true);
          }, 600);
        }
      };
      images.push(img);
    }

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (done) {
      const t = setTimeout(onComplete, 900);
      return () => clearTimeout(t);
    }
  }, [done, onComplete]);

  const circumference = 2 * Math.PI * 54;
  const strokeDash = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {!done ? (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-fed-bg-primary"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Ambient glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className="w-[400px] h-[400px] rounded-full opacity-20"
              style={{
                background: "radial-gradient(circle, #F26522 0%, transparent 70%)",
                filter: "blur(60px)",
              }}
            />
          </div>

          {/* Progress ring */}
          <div className="relative w-36 h-36 mb-8">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
              {/* Track */}
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="3"
              />
              {/* Progress arc */}
              <motion.circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="url(#loaderGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDash}
                style={{ transition: "stroke-dashoffset 0.3s ease" }}
              />
              <defs>
                <linearGradient id="loaderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F26522" />
                  <stop offset="100%" stopColor="#FF8A4C" />
                </linearGradient>
              </defs>
            </svg>

            {/* Center glow dot */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div
                  className="w-3 h-3 rounded-full bg-fed-orange animate-glow-pulse"
                  style={{ boxShadow: "0 0 20px #F26522, 0 0 40px #F26522" }}
                />
                <div className="absolute inset-0 w-3 h-3 rounded-full bg-fed-orange opacity-30 animate-ping" />
              </div>
            </div>
          </div>

          {/* Logo & text */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1
              className="text-3xl font-bold mb-2 gradient-text-orange"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              FED KIIT
            </h1>
            <p className="text-fed-text-secondary text-sm tracking-widest uppercase mb-6">
              Loading Experience
            </p>

            {/* Progress number */}
            <motion.div
              className="text-5xl font-bold text-white tabular-nums"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {progress}
              <span className="text-fed-orange text-2xl">%</span>
            </motion.div>

            {/* Loading bar */}
            <div className="mt-6 w-48 h-px bg-white/10 rounded-full overflow-hidden mx-auto">
              <motion.div
                className="h-full bg-gradient-to-r from-fed-orange to-fed-orange-soft rounded-full"
                style={{ width: `${progress}%`, transition: "width 0.3s ease" }}
              />
            </div>
          </motion.div>

          {/* Corner dots */}
          {[
            "top-8 left-8",
            "top-8 right-8",
            "bottom-8 left-8",
            "bottom-8 right-8",
          ].map((pos, i) => (
            <div
              key={i}
              className={`absolute ${pos} w-2 h-2 rounded-full bg-fed-orange/40 animate-pulse-node`}
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          ))}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
