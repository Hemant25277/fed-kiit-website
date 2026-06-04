"use client";
import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";

// Dynamic imports to keep initial bundle lean
const Loader = dynamic(() => import("@/components/Loader"), { ssr: false });
const ParticleField = dynamic(() => import("@/components/ParticleField"), { ssr: false });
const MorphingOrb = dynamic(() => import("@/components/MorphingOrb"), { ssr: false });
import Navbar from "@/components/Navbar";
import CanvasHero from "@/components/CanvasHero";
import EcosystemNetwork from "@/components/EcosystemNetwork";
import FeatureCards from "@/components/FeatureCards";
import DomainsSection from "@/components/DomainsSection";
import ImpactStats3D from "@/components/ImpactStats3D";
import EventsSection from "@/components/EventsSection";
import Testimonials from "@/components/Testimonials";
import StartupTimeline from "@/components/StartupTimeline";
import SpeakersMarquee3D from "@/components/SpeakersMarquee3D";
import FinalCTA from "@/components/FinalCTA";
import Contact from "@/components/Contact";
import AuthModal from "@/components/AuthModal";
import AIAssistant from "@/components/AIAssistant";
import Sponsors from "@/components/Sponsors";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <>
      {/* Loader */}
      {loading && <Loader onComplete={handleLoaderComplete} />}

      {/* Main site */}
      <div
        style={{
          opacity: loading ? 0 : 1,
          transition: "opacity 0.6s ease",
          pointerEvents: loading ? "none" : "auto",
        }}
      >
        {/* Background particles */}
        <ParticleField />

        {/* Nav */}
        <Navbar 
          onLoginClick={() => setIsAuthModalOpen(true)} 
          isLoggedIn={isLoggedIn}
          onLogout={() => setIsLoggedIn(false)}
        />

        {/* Auth Modal */}
        <AuthModal 
          isOpen={isAuthModalOpen} 
          onClose={() => setIsAuthModalOpen(false)} 
          onLoginSuccess={() => setIsLoggedIn(true)}
        />

        <main>
          {/* 1. Canvas Hero — scroll-driven 70-frame cinematic */}
          <CanvasHero />

          {/* 2. Startup Ecosystem Network + 3D Globe */}
          <EcosystemNetwork />

          {/* Morphing orb divider */}
          <div className="flex items-center justify-center py-8 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t" style={{ borderColor: "rgba(255,255,255,0.04)" }} />
            </div>
            <div className="relative z-10">
              <MorphingOrb color1="#F26522" color2="#8B5CF6" color3="#3B82F6" size={120} speed={0.8} />
            </div>
          </div>

          {/* 3. Sponsors Marquee */}
          <Sponsors />

          {/* 4. Feature Cards */}
          <FeatureCards />

          {/* 4.5 Domains Section (Flowing Menu) */}
          <DomainsSection />

          {/* 5. Impact Stats — 3D animated rings */}
          <ImpactStats3D />

          {/* 6. Events Section */}
          <EventsSection />

          {/* Morphing orb divider */}
          <div className="flex items-center justify-center py-8 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t" style={{ borderColor: "rgba(255,255,255,0.04)" }} />
            </div>
            <div className="relative z-10">
              <MorphingOrb color1="#3B82F6" color2="#10B981" color3="#8B5CF6" size={120} speed={0.6} />
            </div>
          </div>

          {/* 7. Testimonials */}
          <Testimonials />

          {/* 8. Startup Journey Timeline */}
          <StartupTimeline />

          {/* 9. Speakers Marquee — 3D tilt cards */}
          <SpeakersMarquee3D />

          {/* 10. Contact Section */}
          <Contact />

          {/* 11. Final CTA */}
          <FinalCTA />
        </main>

        {/* Global Floating AI Assistant */}
        <AIAssistant />

        {/* Footer */}
        <footer
          className="relative py-16 border-t mt-auto"
          style={{ borderColor: "rgba(255,255,255,0.06)", background: "#050816" }}
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col items-center justify-center gap-8 text-center">
              {/* Logo */}
              <div className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-full overflow-hidden border-[3px] border-fed-orange shadow-[0_0_30px_rgba(242,101,34,0.3)]">
                  <Image src="/fed-logo.png" alt="FED KIIT Logo" width={56} height={56} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div
                    className="font-bold text-white text-lg"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    FED <span className="text-fed-orange">KIIT</span>
                  </div>
                  <div className="text-xs text-fed-text-secondary mt-1">
                    Federation of Entrepreneurship Development
                  </div>
                </div>
              </div>

              {/* Links */}
              <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4">
                {["Ecosystem", "Events", "Journey", "Speakers"].map((l) => (
                  <Link
                    key={l}
                    href={`/#${l.toLowerCase()}`}
                    className="text-sm text-fed-text-secondary hover:text-white transition-colors duration-200"
                  >
                    {l}
                  </Link>
                ))}
              </div>

              {/* Tag */}
              <div className="text-sm text-fed-text-secondary">
                <span className="gradient-text-orange font-semibold block mb-2">
                  Where Ideas Become Startups
                </span>
                <span className="text-xs">© 2024 FED KIIT. All rights reserved.</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
