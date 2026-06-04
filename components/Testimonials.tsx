/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Aarav Sharma",
    role: "Founder, TechFlow (FED Alum '22)",
    quote: "FED didn't just give me resources; they gave me the mindset to build something that actually matters. The mentorship here is unparalleled in the university ecosystem.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&q=80",
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "CEO, InnovateEd",
    quote: "The zero-to-one journey is brutal, but the FED community acts as an incredible shock absorber. I found my co-founder and my first angel investor through their networking nights.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&q=80",
  },
  {
    id: 3,
    name: "Rohan Gupta",
    role: "CTO, NextGen Robotics",
    quote: "If you have an idea, this is the place to break it, test it, and rebuild it. The raw, unfiltered feedback from mentors saved us months of building the wrong product.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80",
  },
];

// Split text into words for staggered reveal animation
function AnimatedQuote({ text, isActive }: { text: string; isActive: boolean }) {
  const words = text.split(" ");
  
  return (
    <div className="relative max-w-5xl mx-auto px-4 md:px-12">
      {/* Massive decorative quote mark */}
      <div 
        className="absolute -top-16 -left-4 md:-left-8 text-8xl md:text-[140px] font-serif leading-none opacity-20 bg-clip-text text-transparent"
        style={{ 
          backgroundImage: "linear-gradient(135deg, #F26522, #8B5CF6)",
          filter: "drop-shadow(0 10px 20px rgba(242,101,34,0.3))"
        }}
      >
        &quot;
      </div>
      
      <h3 
        className="relative text-3xl md:text-5xl font-semibold leading-[1.4] text-white z-10" 
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {words.map((word, i) => (
          <span key={i} className="inline-block pb-2">
            <motion.span
              className="inline-block"
              initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
              animate={{
                opacity: isActive ? 1 : 0,
                y: isActive ? 0 : 15,
                filter: isActive ? "blur(0px)" : "blur(8px)",
              }}
              transition={{
                duration: 0.6,
                delay: isActive ? i * 0.04 : 0,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
            >
              {word}&nbsp;
            </motion.span>
          </span>
        ))}
      </h3>
    </div>
  );
}

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState<any[]>([]);

  // Prevent hydration error and generate premium particles
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    // Generate particles only on the client
    const generatedParticles = [...Array(15)].map((_, i) => {
      const size = Math.random() * 8 + 4; // Slightly larger, premium sizes
      return {
        id: i,
        width: size,
        height: size,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 2,
        duration: Math.random() * 4 + 5,
        xRange: Math.random() * 30 - 15,
        yRange: Math.random() * -50 - 20,
      };
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setParticles(generatedParticles);
  }, []);

  // Auto-play logic
  useEffect(() => {
    if (!isAutoPlaying || !mounted) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 8000); // 8 seconds per testimonial
    
    return () => clearInterval(interval);
  }, [isAutoPlaying, mounted]);

  const handleSelect = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const activeTestimonial = TESTIMONIALS[currentIndex];

  return (
    <section 
      className="py-32 relative overflow-hidden" 
      id="testimonials"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Background gradients */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(242,101,34,0.03) 0%, transparent 60%)"
        }}
      />
      
      {/* Premium Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {mounted && particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              width: p.width,
              height: p.height,
              left: `${p.left}%`,
              top: `${p.top}%`,
              background: `radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)`,
              boxShadow: "0 0 10px rgba(255,255,255,0.2)",
            }}
            animate={{
              x: [0, p.xRange, 0],
              y: [0, p.yRange, 0],
              opacity: [0.1, 0.5, 0.1],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="section-label mb-2">Founder Stories</span>
          <p className="text-fed-text-secondary text-sm tracking-widest uppercase">
            Don&apos;t just take our word for it
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[300px] flex flex-col items-center justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="w-full"
            >
              <AnimatedQuote text={activeTestimonial.quote} isActive={true} />
              
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Avatars */}
        <div className="relative z-10 flex items-center justify-center gap-6 md:gap-10 mt-12 pb-20">
          {TESTIMONIALS.map((t, i) => {
            const isActive = i === currentIndex;
            return (
              <motion.div
                key={t.id}
                onClick={() => handleSelect(i)}
                className={`relative cursor-pointer group ${isActive ? "z-20" : "z-10"}`}
                style={{ transformStyle: "preserve-3d", perspective: 800 }}
                initial={false}
                animate={{
                  scale: isActive ? 1.25 : 1,
                  opacity: isActive ? 1 : 0.4,
                  y: isActive ? -10 : 0,
                  rotateY: isActive ? 0 : i < currentIndex ? 20 : -20,
                }}
                whileHover={{
                  scale: isActive ? 1.25 : 1.1,
                  opacity: isActive ? 1 : 0.8,
                  rotateY: 0,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              >
                {/* Active glow ring */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      className="absolute -inset-2 rounded-full z-[-1]"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      style={{
                        background: "radial-gradient(circle, rgba(242,101,34,0.4) 0%, transparent 70%)",
                        filter: "blur(8px)",
                      }}
                    />
                  )}
                </AnimatePresence>

                {/* Border ring */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2"
                  initial={false}
                  animate={{
                    borderColor: isActive ? "rgba(242,101,34,1)" : "rgba(255,255,255,0.1)",
                    boxShadow: isActive ? "0 0 20px rgba(242,101,34,0.3), inset 0 0 10px rgba(242,101,34,0.3)" : "none",
                  }}
                />

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover p-1 bg-[#050816]"
                />

                {/* Active label (shows name & role) */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      className="absolute top-full left-1/2 mt-6 w-max text-center pointer-events-none"
                      initial={{ opacity: 0, y: -10, x: "-50%" }}
                      animate={{ opacity: 1, y: 0, x: "-50%" }}
                      exit={{ opacity: 0, y: -10, x: "-50%" }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="text-white font-bold text-lg mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        {t.name}
                      </div>
                      <div className="text-fed-orange text-sm font-medium tracking-wide">
                        {t.role}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-3 mt-12">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className="relative py-2 px-1 group"
            >
              <div 
                className={`h-1 rounded-full transition-all duration-300 ${
                  i === currentIndex ? "w-8 bg-fed-orange" : "w-2 bg-white/20 group-hover:bg-white/40"
                }`} 
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
