"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, MapPin, Clock, Users, ArrowRight, Sparkles, Send } from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

export interface EventRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: {
    title: string;
    tagColor: string;
    tag: string;
  } | null;
}

export default function EventRegistrationModal({ isOpen, onClose, event }: EventRegistrationModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      toast.success("Registration successful! Check your email.");
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 2000);
    }, 1500);
  };

  if (!event) return null;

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
                className="w-full max-w-5xl pointer-events-auto relative my-8"
              >
                {/* Massive Glowing Border Background */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-[2px] rounded-[2.5rem] opacity-70 blur-md pointer-events-none"
                  style={{ 
                    background: `conic-gradient(from 0deg, transparent, ${event.tagColor}, transparent, #3B82F6, transparent)`,
                  }}
                />
                <div 
                  className="absolute -inset-4 rounded-[3rem] opacity-30 blur-2xl pointer-events-none"
                  style={{ background: `linear-gradient(135deg, ${event.tagColor}, #3B82F6)` }}
                />

                <div 
                  className="relative overflow-hidden rounded-[2.5rem] flex flex-col md:flex-row shadow-2xl bg-white"
                >
                {/* Left Side - Branding & Event Info (DARK MODE) */}
                <div 
                  className="w-full md:w-2/5 p-10 md:p-14 flex flex-col justify-between relative overflow-hidden hidden md:flex"
                  style={{ background: `linear-gradient(180deg, #0f1322 0%, #050816 100%)` }}
                >
                  <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay pointer-events-none" />
                  
                  {/* Decorative glowing orb */}
                  <div 
                    className="absolute -top-20 -left-20 w-80 h-80 rounded-full blur-[100px]"
                    style={{ background: event.tagColor, opacity: 0.25 }}
                  />

                  <div className="relative z-10">
                    <div 
                      className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase mb-6"
                      style={{ 
                        background: `${event.tagColor}20`, 
                        color: event.tagColor,
                        border: `1px solid ${event.tagColor}50`
                      }}
                    >
                      {event.tag}
                    </div>
                    <h3 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      Register for {event.title}
                    </h3>
                    <p className="text-fed-text-secondary text-lg leading-relaxed">
                      Join the most exclusive startup ecosystem and build the future. Secure your spot now.
                    </p>
                  </div>

                  <div className="relative z-10 space-y-4 mt-12">
                    <div className="flex items-center gap-3 text-white/80 text-sm">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/10 text-lg">✨</div>
                      <span className="font-medium">Limited Seats Available</span>
                    </div>
                    <div className="flex items-center gap-3 text-white/80 text-sm">
                      <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/10 text-lg">🎓</div>
                      <span className="font-medium">Open to all KIITians</span>
                    </div>
                  </div>
                </div>

                {/* Right Side - Form (LIGHT MODE) */}
                <div className="w-full md:w-3/5 p-8 md:p-14 relative bg-white">
                  <button 
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition-all hover:rotate-90 z-20"
                  >
                    <X size={20} />
                  </button>

                  <div className="md:hidden mb-8 pr-12">
                     <h3 className="text-3xl font-bold text-slate-900" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {event.title}
                    </h3>
                  </div>

                  {isSuccess ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center h-full min-h-[500px] text-center"
                    >
                      <div className="relative mb-8">
                        <div className="absolute inset-0 bg-green-500 blur-2xl opacity-20 rounded-full animate-pulse" />
                        <div className="w-28 h-28 rounded-full bg-green-50 border border-green-200 flex items-center justify-center relative z-10">
                          <Sparkles className="text-green-500 w-12 h-12" />
                        </div>
                      </div>
                      <h4 className="text-4xl font-bold text-slate-900 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Registration Complete!</h4>
                      <p className="text-slate-500 text-lg">Your spot is secured. Check your email for details.</p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-8 max-h-[85vh] overflow-y-auto pr-4 custom-scrollbar mt-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {/* Name */}
                        <div className="space-y-3">
                          <label className="text-xs font-bold tracking-wider uppercase text-slate-500 pl-1">Full Name</label>
                          <input required type="text" placeholder="John Doe" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-fed-orange focus:border-transparent transition-all text-base shadow-sm" />
                        </div>
                        
                        {/* Roll No */}
                        <div className="space-y-3">
                          <label className="text-xs font-bold tracking-wider uppercase text-slate-500 pl-1">Roll Number</label>
                          <input required type="text" placeholder="2105..." className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-fed-orange focus:border-transparent transition-all text-base shadow-sm" />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {/* College Email */}
                        <div className="space-y-3">
                          <label className="text-xs font-bold tracking-wider uppercase text-slate-500 pl-1">College Email ID</label>
                          <input required type="email" placeholder="2105...@kiit.ac.in" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-fed-orange focus:border-transparent transition-all text-base shadow-sm" />
                        </div>

                        {/* Personal Email */}
                        <div className="space-y-3">
                          <label className="text-xs font-bold tracking-wider uppercase text-slate-500 pl-1">Personal Email ID</label>
                          <input required type="email" placeholder="john@gmail.com" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-fed-orange focus:border-transparent transition-all text-base shadow-sm" />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {/* Course */}
                        <div className="space-y-3">
                          <label className="text-xs font-bold tracking-wider uppercase text-slate-500 pl-1">Course / Branch</label>
                          <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-fed-orange focus:border-transparent transition-all appearance-none cursor-pointer text-base shadow-sm">
                            <option value="" disabled selected>Select Course</option>
                            <option value="cse">Computer Science (CSE)</option>
                            <option value="it">Information Technology (IT)</option>
                            <option value="ece">Electronics (ECE)</option>
                            <option value="ee">Electrical (EE)</option>
                            <option value="mech">Mechanical</option>
                            <option value="civil">Civil</option>
                            <option value="biotech">Biotechnology</option>
                            <option value="other">Other</option>
                          </select>
                        </div>

                        {/* Year of Study */}
                        <div className="space-y-3">
                          <label className="text-xs font-bold tracking-wider uppercase text-slate-500 pl-1">Year of Study</label>
                          <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-fed-orange focus:border-transparent transition-all appearance-none cursor-pointer text-base shadow-sm">
                            <option value="" disabled selected>Select Year</option>
                            <option value="1">1st Year</option>
                            <option value="2">2nd Year</option>
                            <option value="3">3rd Year</option>
                            <option value="4">4th Year</option>
                            <option value="5">5th Year (Dual)</option>
                          </select>
                        </div>
                      </div>

                      {/* Socials */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {/* LinkedIn */}
                        <div className="space-y-3">
                          <label className="text-xs font-bold tracking-wider uppercase text-slate-500 pl-1">LinkedIn Profile (Optional)</label>
                          <input type="url" placeholder="linkedin.com/in/..." className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-fed-orange focus:border-transparent transition-all text-base shadow-sm" />
                        </div>
                        
                        {/* Portfolio */}
                        <div className="space-y-3">
                          <label className="text-xs font-bold tracking-wider uppercase text-slate-500 pl-1">GitHub / Portfolio (Optional)</label>
                          <input type="url" placeholder="github.com/..." className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-fed-orange focus:border-transparent transition-all text-base shadow-sm" />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {/* Domain */}
                        <div className="space-y-3">
                          <label className="text-xs font-bold tracking-wider uppercase text-slate-500 pl-1">Preferred Domain</label>
                          <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-fed-orange focus:border-transparent transition-all appearance-none cursor-pointer text-base shadow-sm">
                            <option value="" disabled selected>Select Domain</option>
                            <option value="web">Web Development</option>
                            <option value="app">App Development</option>
                            <option value="uiux">UI/UX Design</option>
                            <option value="aiml">AI / Machine Learning</option>
                            <option value="marketing">Marketing & Growth</option>
                            <option value="operations">Operations & Management</option>
                          </select>
                        </div>

                        {/* Startup Idea */}
                        <div className="space-y-3">
                          <label className="text-xs font-bold tracking-wider uppercase text-slate-500 pl-1">Do you have a startup idea?</label>
                          <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-fed-orange focus:border-transparent transition-all appearance-none cursor-pointer text-base shadow-sm">
                            <option value="" disabled selected>Select an option</option>
                            <option value="yes">Yes, I'm working on one</option>
                            <option value="idea">I have an idea, but haven't started</option>
                            <option value="no">No, I want to join a team/learn</option>
                          </select>
                        </div>
                      </div>

                      {/* Expectation */}
                      <div className="space-y-3">
                        <label className="text-xs font-bold tracking-wider uppercase text-slate-500 pl-1">What do you hope to gain from this event?</label>
                        <textarea required rows={3} placeholder="Tell us what you're looking for..." className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-fed-orange focus:border-transparent transition-all text-base shadow-sm resize-none"></textarea>
                      </div>

                      {/* Submit Button */}
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full mt-10 py-5 rounded-xl text-white font-bold tracking-wide flex items-center justify-center gap-3 group relative overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed shadow-xl"
                        style={{ background: `linear-gradient(135deg, ${event.tagColor}, #3B82F6)` }}
                      >
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        {isSubmitting ? (
                          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <span className="relative z-10 text-lg">Secure Your Spot</span> 
                            <Send size={20} className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          </>
                        )}
                      </motion.button>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
