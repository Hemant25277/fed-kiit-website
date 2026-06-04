"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success">("idle");
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse tracking for glow and 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), { stiffness: 150, damping: 20 });

  // Mouse tracking for the glow effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      
      // Calculate relative position (-0.5 to 0.5) for 3D tilt
      const rx = (e.clientX - rect.left) / rect.width - 0.5;
      const ry = (e.clientY - rect.top) / rect.height - 0.5;
      
      mouseX.set(rx);
      mouseY.set(ry);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("mousemove", handleMouseMove);
      container.addEventListener("mouseleave", handleMouseLeave);
    }
    return () => {
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    
    // Simulate API call
    setTimeout(() => {
      setFormState("success");
      toast.success("Message sent successfully! We'll get back to you soon.");
      // Reset fields
      setFormName("");
      setFormEmail("");
      setFormMessage("");
      setTimeout(() => {
        setFormState("idle");
      }, 3000);
    }, 1500);
  };

  return (
    <section className="py-24 relative overflow-hidden flex flex-col items-center justify-center w-full" id="contact">
      {/* Dynamic Background Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[600px] rounded-full opacity-5 pointer-events-none" 
        style={{ background: "radial-gradient(circle, #3B82F6 0%, transparent 60%)", filter: "blur(80px)" }} 
      />

      <div className="w-full max-w-3xl px-6 relative z-10 flex flex-col items-center text-center" style={{ perspective: "1500px" }}>
        <div className="mb-16">
          <span className="section-label mb-2 inline-block">Get in Touch</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Ready to Build the <span className="gradient-text-blue">Future?</span>
          </h2>
          <p className="text-fed-text-secondary">
            Whether you have an idea, want to partner, or just want to say hi.
          </p>
        </div>

        <motion.div 
          ref={containerRef}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative rounded-3xl p-px group w-full text-left"
        >
          {/* Animated gradient border */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-fed-blue/30 via-transparent to-fed-purple/30 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="relative bg-fed-bg-primary/60 backdrop-blur-3xl rounded-[23px] p-8 md:p-12 z-10 shadow-2xl">
            {/* Inner Glare / Glow */}
            <div className="absolute inset-0 rounded-[23px] bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
            <AnimatePresence mode="wait">
              {formState === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mb-6 text-green-400 border border-green-500/30"
                  >
                    <CheckCircle2 size={40} />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    Message Sent!
                  </h3>
                  <p className="text-fed-text-secondary">
                    We'll get back to you as soon as possible.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6" style={{ transform: "translateZ(20px)" }}>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold tracking-wider text-white/50 uppercase pl-1">Full Name</label>
                      <input 
                        type="text"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/30 focus:outline-none focus-visible:border-fed-orange focus-visible:ring-2 focus-visible:ring-fed-orange/50 transition-all duration-300"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold tracking-wider text-white/50 uppercase pl-1">Email Address</label>
                      <input 
                        type="email"
                        required
                        value={formEmail}
                        onChange={(e) => setFormEmail(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/30 focus:outline-none focus-visible:border-fed-orange focus-visible:ring-2 focus-visible:ring-fed-orange/50 transition-all duration-300"
                        placeholder="john@startup.com"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2" style={{ transform: "translateZ(20px)" }}>
                    <label className="text-xs font-semibold tracking-wider text-white/50 uppercase pl-1">Message</label>
                    <textarea 
                      required
                      rows={5}
                      value={formMessage}
                      onChange={(e) => setFormMessage(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/30 focus:outline-none focus-visible:border-fed-orange focus-visible:ring-2 focus-visible:ring-fed-orange/50 transition-all duration-300 resize-none"
                      placeholder="Tell us about your idea..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formState === "submitting"}
                    className="w-full py-4 mt-6 rounded-xl text-white font-semibold transition-all relative overflow-hidden group flex items-center justify-center gap-2 border border-white/10 hover:border-white/20"
                    style={{
                      background: "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))",
                      boxShadow: "0 10px 30px -10px rgba(59,130,246,0.3)",
                      transform: "translateZ(30px)",
                    }}
                  >
                    {/* Hover bright background */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.4), rgba(139,92,246,0.4))" }} />
                    {formState === "submitting" ? (
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
