"use client";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  depth?: number;
}

export default function TiltCard3D({
  children,
  className = "",
  glowColor = "#F26522",
  depth = 40,
}: TiltCard3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [`${depth / 2}deg`, `-${depth / 2}deg`]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [`-${depth / 2}deg`, `${depth / 2}deg`]);

  // Glare position
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["0%", "100%"]);
  const glareOpacity = useTransform(
    mouseXSpring,
    [-0.5, 0, 0.5],
    [0.15, 0, 0.15]
  );

  // Shadow depth follows rotation
  const shadowX = useTransform(mouseXSpring, [-0.5, 0.5], [-20, 20]);
  const shadowY = useTransform(mouseYSpring, [-0.5, 0.5], [-20, 20]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: "1200px",
      }}
      animate={{
        scale: isHovered ? 1.04 : 1,
        z: isHovered ? 30 : 0,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className={`relative cursor-pointer ${className}`}
    >
      {/* Glare overlay */}
      <motion.div
        className="absolute inset-0 rounded-[inherit] pointer-events-none overflow-hidden z-20"
        style={{ opacity: glareOpacity }}
      >
        <motion.div
          className="absolute w-[200%] h-[200%] -top-[50%] -left-[50%] rounded-full"
          style={{
            background: `radial-gradient(circle at ${glareX.get()}% ${glareY.get()}%, rgba(255,255,255,0.4) 0%, transparent 50%)`,
            x: glareX,
            y: glareY,
          }}
        />
      </motion.div>

      {/* Dynamic shadow */}
      <motion.div
        className="absolute inset-0 rounded-[inherit] pointer-events-none z-[-1]"
        style={{
          x: shadowX,
          y: shadowY,
          boxShadow: isHovered
            ? `0 25px 60px -10px ${glowColor}40, 0 0 40px ${glowColor}20`
            : `0 10px 30px -10px rgba(0,0,0,0.5)`,
          filter: "blur(20px)",
          opacity: 0.7,
        }}
      />

      {/* Card content */}
      <div style={{ transform: "translateZ(0px)" }}>
        {children}
      </div>

      {/* Floating highlight layer */}
      <motion.div
        className="absolute inset-0 rounded-[inherit] pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${glareX} ${glareY}, ${glowColor}15 0%, transparent 60%)`,
          opacity: isHovered ? 1 : 0,
          transition: "opacity 0.3s",
        }}
      />
    </motion.div>
  );
}
