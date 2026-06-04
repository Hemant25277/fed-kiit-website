"use client";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

import LogoLoop from "./LogoLoop";

// Real tech company colored logos for a premium, realistic look
const SPONSORS = [
  {
    name: "Google",
    logo: <img src="https://cdn.simpleicons.org/google" alt="Google" className="h-5 md:h-6 w-auto object-contain drop-shadow-md" />
  },
  {
    name: "Microsoft",
    logo: <img src="https://cdn.simpleicons.org/microsoft" alt="Microsoft" className="h-5 md:h-6 w-auto object-contain drop-shadow-md" />
  },
  {
    name: "Meta",
    logo: <img src="https://cdn.simpleicons.org/meta" alt="Meta" className="h-5 md:h-6 w-auto object-contain drop-shadow-md" />
  },
  {
    name: "Stripe",
    logo: <img src="https://cdn.simpleicons.org/stripe" alt="Stripe" className="h-5 md:h-6 w-auto object-contain drop-shadow-md" />
  },
  {
    name: "Notion",
    logo: <img src="https://cdn.simpleicons.org/notion/white" alt="Notion" className="h-5 md:h-6 w-auto object-contain drop-shadow-md" />
  },
  {
    name: "Vercel",
    logo: <img src="https://cdn.simpleicons.org/vercel/white" alt="Vercel" className="h-5 md:h-6 w-auto object-contain drop-shadow-md" />
  },
  {
    name: "OpenAI",
    logo: <img src="https://cdn.simpleicons.org/openai/white" alt="OpenAI" className="h-5 md:h-6 w-auto object-contain drop-shadow-md" />
  },
  {
    name: "GitHub",
    logo: <img src="https://cdn.simpleicons.org/github/white" alt="GitHub" className="h-5 md:h-6 w-auto object-contain drop-shadow-md" />
  },
];

function SponsorCard({ sponsor }: { sponsor: typeof SPONSORS[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Smooth mouse follow values for 3D tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);
  
  const glareOpacity = useTransform(mouseYSpring, [-0.5, 0.5], [0, 0.15]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["-100%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Normalize mouse position between -0.5 and 0.5
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="w-48 md:w-64 h-24 md:h-32 glass rounded-2xl flex items-center justify-center relative overflow-hidden group border-white/5 cursor-crosshair mx-2"
    >
      {/* Glare effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-white/40 to-transparent pointer-events-none"
        style={{ opacity: glareOpacity, y: glareY }}
      />
      
      {/* Inner premium glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]" />
      
      {/* Logo */}
      <div 
        className="text-white/40 group-hover:text-white transition-colors duration-500"
        style={{ transform: "translateZ(30px)" }} // Pops out in 3D
      >
        {sponsor.logo}
      </div>
    </motion.div>
  );
}

export default function Sponsors() {
  return (
    <section className="py-24 relative overflow-hidden" id="sponsors">
      {/* Subtle Background Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-64 rounded-full opacity-10 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, #F26522 0%, transparent 60%)",
          filter: "blur(60px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 mb-16 text-center relative z-10">
        <span className="section-label">Supported By</span>
        <h2 className="text-3xl md:text-4xl font-bold mt-4 text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          The Best in the <span className="gradient-text-orange">Industry</span>
        </h2>
      </div>

      <div className="w-full relative z-10 perspective-[1000px]">
        <LogoLoop
          logos={SPONSORS}
          speed={60}
          direction="left"
          logoHeight={128} // Corresponds to the h-32 of our cards
          gap={16} // Reduced gap since mx-2 is on the cards
          hoverSpeed={10} // Decelerate on hover
          fadeOut={true}
          fadeOutColor="#050816" // The background color of the site
          ariaLabel="Sponsor logos"
          renderItem={(sponsor) => <SponsorCard sponsor={sponsor} />}
        />
      </div>
    </section>
  );
}
