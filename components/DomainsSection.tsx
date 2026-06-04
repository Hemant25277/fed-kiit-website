"use client";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

// Dynamically import FlowingMenu to avoid SSR issues with GSAP and window
const FlowingMenu = dynamic(() => import("./FlowingMenu"), { ssr: false });

export default function DomainsSection() {
  const domainsItems = [
    { 
      link: '#features', 
      text: 'STARTUP INCUBATION', 
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800' 
    },
    { 
      link: '#events', 
      text: 'GLOBAL HACKATHONS', 
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800' 
    },
    { 
      link: '#journey', 
      text: 'TECH WORKSHOPS', 
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800' 
    },
    { 
      link: '#contact', 
      text: 'EXPERT MENTORSHIP', 
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800' 
    }
  ];

  return (
    <section id="domains" className="relative py-24 bg-[#050816] overflow-hidden">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fed-orange/10 border border-fed-orange/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-fed-orange animate-pulse" />
            <span className="text-fed-orange text-sm font-bold tracking-widest uppercase">Our Core Pillars</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            The <span className="gradient-text-orange">Ecosystem</span>
          </h2>
          <p className="text-fed-text-secondary text-lg max-w-2xl mx-auto">
            Everything you need to turn a wild idea into a hyper-growth startup. We provide the platform, you provide the ambition.
          </p>
        </motion.div>
      </div>

      {/* Flowing Menu Container */}
      <div className="w-full relative z-10 border-y border-white/5" style={{ height: '600px' }}>
        <FlowingMenu 
          items={domainsItems} 
          speed={12} 
          textColor="#ffffff" 
          bgColor="#050816" 
          marqueeBgColor="#F26522" 
          marqueeTextColor="#050816" 
          borderColor="rgba(255, 255, 255, 0.05)"
        />
      </div>

      {/* Decorative Glows */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-fed-orange/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-fed-blue/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />
    </section>
  );
}
