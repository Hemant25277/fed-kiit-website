"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, CheckCircle2, Zap } from "lucide-react";
import Link from "next/link";

export interface FeatureDetails {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  gradient: string;
  details?: {
    practicalApplication: string;
    benefits: string[];
    ctaText?: string;
    ctaLink?: string;
    stats?: { label: string; value: string }[];
  };
}

interface FeatureModalProps {
  isOpen: boolean;
  onClose: () => void;
  feature: FeatureDetails | null;
}

export default function FeatureModal({ isOpen, onClose, feature }: FeatureModalProps) {
  if (!feature) return null;

  const hasDetails = !!feature.details;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[210] overflow-y-auto pointer-events-none custom-scrollbar">
            <div className="flex min-h-full items-center justify-center p-4 sm:p-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="w-full max-w-4xl pointer-events-auto relative my-8"
              >
                {/* Glowing Border Background */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-[2px] rounded-[2.5rem] opacity-50 blur-md pointer-events-none"
                  style={{ 
                    background: `conic-gradient(from 0deg, transparent, ${feature.color}, transparent, #ffffff, transparent)`,
                  }}
                />
                <div 
                  className="absolute -inset-4 rounded-[3rem] opacity-20 blur-2xl pointer-events-none"
                  style={{ background: `linear-gradient(135deg, ${feature.color}, transparent)` }}
                />

                <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl bg-[#0a0f1c] border border-white/10">
                  {/* Decorative glowing orb */}
                  <div 
                    className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-[120px] pointer-events-none"
                    style={{ background: feature.color, opacity: 0.15 }}
                  />

                  {/* Header */}
                  <div className="p-8 md:p-12 pb-0 relative z-10">
                    <button 
                      onClick={onClose}
                      className="absolute top-8 right-8 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all hover:rotate-90 z-20"
                    >
                      <X size={20} />
                    </button>

                    <div className="flex items-start gap-6">
                      <div 
                        className="w-20 h-20 rounded-2xl flex items-center justify-center shrink-0 border"
                        style={{ 
                          background: `${feature.color}15`,
                          borderColor: `${feature.color}30`
                        }}
                      >
                        {feature.icon}
                      </div>
                      <div>
                        <div 
                          className="inline-block px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-3"
                          style={{ 
                            background: `${feature.color}20`, 
                            color: feature.color,
                            border: `1px solid ${feature.color}50`
                          }}
                        >
                          Core Feature
                        </div>
                        <h3 className="text-3xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                          {feature.title}
                        </h3>
                        <p className="text-fed-text-secondary text-lg leading-relaxed max-w-2xl">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Body Content */}
                  {hasDetails && (
                    <div className="p-8 md:p-12 relative z-10">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        
                        {/* Left Column: Practical Application */}
                        <div className="space-y-8">
                          <div>
                            <h4 className="text-xl font-bold text-white mb-4 flex items-center gap-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                              <Zap className="w-5 h-5" style={{ color: feature.color }} />
                              How it works in practice
                            </h4>
                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 relative overflow-hidden">
                              <div className="absolute top-0 left-0 w-1 h-full" style={{ background: feature.color }} />
                              <p className="text-fed-text-secondary leading-relaxed">
                                {feature.details!.practicalApplication}
                              </p>
                            </div>
                          </div>

                          {/* Stats */}
                          {feature.details!.stats && (
                            <div className="grid grid-cols-2 gap-4">
                              {feature.details!.stats.map((stat, idx) => (
                                <div key={idx} className="p-5 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-center items-center text-center">
                                  <div className="text-3xl font-bold mb-1" style={{ color: feature.color, fontFamily: "'Space Grotesk', sans-serif" }}>
                                    {stat.value}
                                  </div>
                                  <div className="text-xs text-fed-text-secondary uppercase tracking-wider font-semibold">
                                    {stat.label}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Right Column: Benefits & CTA */}
                        <div className="space-y-8 flex flex-col">
                          <div>
                            <h4 className="text-xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                              Key Outcomes
                            </h4>
                            <ul className="space-y-4">
                              {feature.details!.benefits.map((benefit, idx) => (
                                <motion.li 
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: 0.2 + idx * 0.1 }}
                                  key={idx} 
                                  className="flex items-start gap-3"
                                >
                                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: feature.color }} />
                                  <span className="text-white/80 leading-relaxed">{benefit}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>

                          {/* CTA Button */}
                          {feature.details!.ctaText && (
                            <div className="mt-auto pt-8">
                              <Link 
                                href={feature.details!.ctaLink || "/#contact"}
                                onClick={onClose}
                                className="w-full py-4 rounded-xl text-white font-bold tracking-wide flex items-center justify-center gap-2 group relative overflow-hidden transition-transform hover:scale-[1.02] active:scale-[0.98]"
                                style={{ background: `linear-gradient(135deg, ${feature.color}, transparent)` }}
                              >
                                <div className="absolute inset-0 bg-white/10" />
                                <span className="relative z-10">{feature.details!.ctaText}</span>
                                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                              </Link>
                            </div>
                          )}
                        </div>

                      </div>
                    </div>
                  )}

                  {!hasDetails && (
                    <div className="p-12 text-center text-white/50">
                      More details coming soon.
                    </div>
                  )}

                </div>
              </motion.div>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
