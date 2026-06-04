"use client";
import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";

const NAV_LINKS = [
  { label: "Ecosystem", href: "/#ecosystem" },
  { label: "Features", href: "/#features" },
  { label: "Impact", href: "/#impact" },
  { label: "Events", href: "/#events" },
  { label: "Journey", href: "/#journey" },
  { label: "Team", href: "/team" },
  { label: "Blogs", href: "/blogs" },
  { label: "Showcase", href: "/showcase" },
];

interface NavbarProps {
  onLoginClick?: () => void;
  isLoggedIn?: boolean;
  onLogout?: () => void;
}

export default function Navbar({ onLoginClick, isLoggedIn, onLogout }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => {
    setScrolled(v > 60);
  });

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        background: scrolled ? "rgba(5,8,22,0.85)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" onClick={handleLinkClick} className="flex items-center gap-3 group">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center overflow-hidden border-2 border-transparent group-hover:border-fed-orange transition-colors duration-300"
            style={{
              boxShadow: "0 0 20px rgba(242,101,34,0.4)",
            }}
          >
            <Image src="/fed-logo.png" alt="FED KIIT Logo" width={40} height={40} className="w-full h-full object-cover" />
          </div>
          <span
            className="font-bold text-lg text-white group-hover:text-fed-orange transition-colors duration-300"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            FED <span className="text-fed-orange">KIIT</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={handleLinkClick}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-fed-orange group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* CTA & Login */}
        <div className="hidden md:flex items-center gap-4">
          {isLoggedIn ? (
            <>
              <span className="text-sm font-medium text-fed-orange">Welcome!</span>
              <button
                onClick={() => {
                  if (onLogout) onLogout();
                  toast.success("Successfully signed out!");
                }}
                className="text-sm font-semibold text-white/80 hover:text-white transition-colors duration-200"
              >
                Sign Out
              </button>
            </>
          ) : (
            <button
              onClick={onLoginClick}
              className="relative px-8 py-3 rounded-full font-bold transition-all duration-300 overflow-hidden group border border-fed-blue/40 bg-fed-blue/10 hover:bg-fed-blue/20 hover:border-fed-blue/80 shadow-[0_0_20px_rgba(59,130,246,0.15)] hover:shadow-[0_0_40px_rgba(59,130,246,0.5)] hover:-translate-y-0.5 active:scale-95"
              style={{ backdropFilter: "blur(12px)" }}
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-fed-blue/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
              <span className="relative z-10 text-white flex items-center gap-2 drop-shadow-md tracking-wider uppercase text-sm">
                Log In
              </span>
            </button>
          )}
          <Link
            href="/#cta"
            onClick={handleLinkClick}
            className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300"
            style={{
              background: "rgba(242,101,34,0.12)",
              border: "1px solid rgba(242,101,34,0.3)",
              color: "#FF8A4C",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(242,101,34,0.25)";
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(242,101,34,0.3)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "rgba(242,101,34,0.12)";
              (e.currentTarget as HTMLElement).style.boxShadow = "none";
            }}
          >
            Join FED →
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className="block w-6 h-0.5 bg-white transition-all duration-300"
            style={{ transform: menuOpen ? "rotate(45deg) translate(2px, 3px)" : "none" }}
          />
          <span
            className="block w-6 h-0.5 bg-white transition-all duration-300"
            style={{ opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="block w-6 h-0.5 bg-white transition-all duration-300"
            style={{ transform: menuOpen ? "rotate(-45deg) translate(2px, -3px)" : "none" }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={{ height: menuOpen ? "auto" : 0, opacity: menuOpen ? 1 : 0 }}
        className="md:hidden overflow-hidden"
        style={{
          background: "rgba(5,8,22,0.95)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-white/80 hover:text-white py-2 text-sm font-medium border-b border-white/5"
              onClick={handleLinkClick}
            >
              {link.label}
            </Link>
          ))}
          {isLoggedIn ? (
            <button
              onClick={() => {
                setMenuOpen(false);
                onLogout?.();
              }}
              className="text-white/80 hover:text-white py-2 text-sm font-medium border-b border-white/5 text-left"
            >
              Sign Out
            </button>
          ) : (
                <button
                  onClick={() => {
                    handleLinkClick();
                    onLoginClick?.();
                  }}
                  className="relative w-full text-center py-4 px-4 text-base font-bold text-white bg-fed-blue/10 border border-fed-blue/40 hover:bg-fed-blue/20 hover:border-fed-blue/80 rounded-xl transition-all shadow-[0_0_20px_rgba(59,130,246,0.15)] active:scale-[0.98] overflow-hidden group tracking-wider uppercase"
                >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-fed-blue/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
                  <span className="relative z-10">Log In</span>
                </button>
          )}
          <Link href="/#cta" className="btn-primary text-center mt-2 px-5 py-3" onClick={handleLinkClick}>
            <span>Join FED</span>
          </Link>
        </div>
      </motion.div>
    </motion.nav>
  );
}
