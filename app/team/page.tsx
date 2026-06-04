"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import AuthModal from "@/components/AuthModal";
import AIAssistant from "@/components/AIAssistant";
import { Link, Globe, Share2, Mail, X } from "lucide-react";

const FIC = {
  name: "Dr. Vishal Pradhan",
  role: "Faculty In Charge",
  department: "School of Management",
  photo: "/team/boy1.png",
  quote:
    "As FIC of FED, my vision is to ignite curiosity, nurture confidence, and inspire students to rise beyond limits—so they walk into KIIT as learners and grow into innovators who shape the world.",
  bio: "Dr. Vishal Pradhan is a distinguished faculty member at KIIT who guides the Federation of Entrepreneurship Development with a passion for nurturing the next generation of Indian entrepreneurs. With over a decade of experience in academia and industry, he brings a unique blend of theoretical knowledge and practical insight.",
  linkedin: "https://linkedin.com/in/vishal-pradhan",
  email: "vishal.pradhan@kiit.ac.in",
};

const BOARD = [
  {
    name: "Aryan Mehta",
    role: "President",
    year: "4th Year • CSE",
    photo: "/team/aryan.png",
    bio: "Serial builder and visionary leader who has launched 2 startups during his KIIT tenure. Aryan drives the overall strategy of FED, fostering a culture where every student is empowered to think like a founder.",
    linkedin: "https://linkedin.com/in/aryan-mehta",
    email: "aryan.mehta@kiit.ac.in",
  },
  {
    name: "Priya Nair",
    role: "Vice President",
    year: "3rd Year • ECE",
    photo: "/team/priya.png",
    bio: "A driven leader with a knack for community building and operations. Priya has been instrumental in scaling FED's membership from 200 to 800+ students in a single academic year.",
    linkedin: "https://linkedin.com/in/priya-nair",
    email: "priya.nair@kiit.ac.in",
  },
  {
    name: "Rohan Gupta",
    role: "Head of Technology",
    year: "3rd Year • CSE",
    photo: "/team/rohan.png",
    bio: "Full-stack developer and open-source contributor. Rohan leads FED's tech initiatives, from building internal tools to organising flagship hackathons that attract participants from across India.",
    linkedin: "https://linkedin.com/in/rohan-gupta",
    email: "rohan.gupta@kiit.ac.in",
  },
  {
    name: "Ananya Sharma",
    role: "Head of Marketing",
    year: "3rd Year • MBA",
    photo: "/team/ananya.png",
    bio: "Brand strategist and storyteller. Ananya crafts FED's public narrative across social media, growing our Instagram following by 300% and landing features in major student media outlets.",
    linkedin: "https://linkedin.com/in/ananya-sharma",
    email: "ananya.sharma@kiit.ac.in",
  },
  {
    name: "Karan Singhania",
    role: "Head of Finance",
    year: "4th Year • Finance",
    photo: "/team/karan.png",
    bio: "A CFA aspirant with a strong grip on startup financials and fundraising. Karan manages FED's budget, sponsorship deals, and has helped secure ₹15L+ in event funding over two years.",
    linkedin: "https://linkedin.com/in/karan-singhania",
    email: "karan.singhania@kiit.ac.in",
  },
  {
    name: "Sneha Reddy",
    role: "Head of Events",
    year: "2nd Year • BBA",
    photo: "/team/sneha.png",
    bio: "Passionate event architect who transforms ideas into unforgettable experiences. Sneha has led the execution of 12+ events in a single semester, including FED's flagship Startup Summit.",
    linkedin: "https://linkedin.com/in/sneha-reddy",
    email: "sneha.reddy@kiit.ac.in",
  },
];

const CORE = [
  {
    name: "Vivaan Khanna",
    role: "Design Lead",
    year: "2nd Year • Design",
    photo: "/team/vivaan.png",
  },
  {
    name: "Ishaan Roy",
    role: "Developer",
    year: "2nd Year • CSE",
    photo: "/team/boy2.png",
  },
  {
    name: "Meera Joshi",
    role: "Content Writer",
    year: "1st Year • Journalism",
    photo: "/team/meera.png",
  },
  {
    name: "Aditya Verma",
    role: "Community Manager",
    year: "2nd Year • MBA",
    photo: "/team/aditya.png",
  },
  {
    name: "Riya Kapoor",
    role: "Social Media Manager",
    year: "1st Year • Media",
    photo: "/team/riya.png",
  },
  {
    name: "Sarthak Jain",
    role: "Event Coordinator",
    year: "2nd Year • BBA",
    photo: "/team/boy3.png",
  },
];

function ContactButton({ icon: Icon, text, size = 12, className = "" }: { icon: any, text: string, size?: number, className?: string }) {
  const [expanded, setExpanded] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Determine if link or email
    if (text.startsWith('http') || text.startsWith('www')) {
      window.open(text.startsWith('http') ? text : `https://${text}`, '_blank', 'noopener,noreferrer');
    } else if (text.includes('@')) {
      window.open(`mailto:${text}`);
    } else {
      navigator.clipboard.writeText(text);
    }

    // Copy to clipboard & show feedback
    navigator.clipboard.writeText(text).catch(() => {});
    setExpanded(true);
    setTimeout(() => setExpanded(false), 3000);
  };

  return (
    <motion.button
      onClick={handleClick}
      initial={false}
      animate={{ width: expanded ? "auto" : size === 12 ? 28 : 40 }}
      className={`relative overflow-hidden flex items-center justify-start whitespace-nowrap bg-white/5 border border-white/10 text-white/50 hover:text-white hover:bg-white/10 hover:border-white/20 transition-colors ${className}`}
      style={{ height: size === 12 ? 28 : 40, borderRadius: 20 }}
      title={text}
    >
      <div className="flex items-center justify-center shrink-0" style={{ width: size === 12 ? 28 : 40, height: size === 12 ? 28 : 40 }}>
        <Icon size={size} />
      </div>
      <AnimatePresence>
        {expanded && (
          <motion.span
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="text-[11px] font-medium pr-3 -ml-1 text-white truncate"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {text.includes('@') ? text : 'Link'} <span className="text-fed-orange ml-1">↗ Opened</span>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

function MemberModal({ member, onClose }: { member: typeof BOARD[0] | null; onClose: () => void }) {
  if (!member) return null;
  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center backdrop-blur-md p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-lg w-full rounded-3xl overflow-hidden border border-white/10"
          style={{
            background: "linear-gradient(135deg, rgba(10,14,28,0.95) 0%, rgba(20,10,40,0.95) 100%)",
            boxShadow: "0 40px 80px -20px rgba(0,0,0,0.8), 0 0 60px rgba(242,101,34,0.15)",
          }}
        >
          {/* Gradient header */}
          <div
            className="h-32 w-full relative"
            style={{ background: "linear-gradient(135deg, #F26522 0%, #8B5CF6 100%)", opacity: 0.8 }}
          />

          {/* Avatar */}
          <div className="absolute top-16 left-1/2 -translate-x-1/2">
            <div className="w-28 h-28 rounded-2xl border-4 border-[#0a0e1c] overflow-hidden shadow-2xl">
              <Image src={member.photo} alt={member.name} width={112} height={112} className="object-cover w-full h-full" />
            </div>
          </div>

          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white/60 hover:text-white transition-colors"
          >
            <X size={16} />
          </button>

          <div className="pt-20 pb-8 px-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {member.name}
            </h3>
            <p className="text-fed-orange font-bold text-sm uppercase tracking-widest mb-1">{member.role}</p>
            <p className="text-white/40 text-sm mb-6">{member.year}</p>
            <p className="text-white/70 leading-relaxed text-sm mb-8">{member.bio}</p>

            {/* Social links */}
            <div className="flex items-center justify-center gap-4">
              {member.linkedin && <ContactButton icon={Link} text={member.linkedin} size={16} />}
              {member.email && <ContactButton icon={Mail} text={member.email} size={16} />}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function TeamPage() {
  const [selectedMember, setSelectedMember] = useState<typeof BOARD[0] | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="min-h-screen bg-[#050816] text-white selection:bg-fed-orange/30">
      <Navbar
        onLoginClick={() => setIsAuthModalOpen(true)}
        isLoggedIn={isLoggedIn}
        onLogout={() => setIsLoggedIn(false)}
      />
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={() => setIsLoggedIn(true)}
      />
      <AIAssistant />

      {/* Animated background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-40 w-96 h-96 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #F26522, transparent)", filter: "blur(80px)" }} />
        <div className="absolute bottom-1/4 -right-40 w-96 h-96 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #8B5CF6, transparent)", filter: "blur(80px)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-5" style={{ background: "radial-gradient(ellipse, #3B82F6, transparent)", filter: "blur(100px)" }} />
      </div>

      <main className="relative z-10 pt-32 pb-24">
        {/* Header */}
        <div className="text-center px-6 mb-24">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="section-label mb-4 inline-block"
          >
            The People Behind FED
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold mb-6"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Meet Our{" "}
            <span className="gradient-text-orange">Team</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          >
            We are a tight-knit community of passionate people devoted to bringing vibrant and awe-inspiring changes in the field of Entrepreneurship.
          </motion.p>
        </div>

        {/* ─── Faculty In Charge ─── */}
        <div className="max-w-4xl mx-auto px-6 mb-28">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden border border-white/10 group"
            style={{ background: "linear-gradient(135deg, rgba(20,12,30,0.9) 0%, rgba(10,14,28,0.9) 100%)" }}
          >
            {/* Orange accent line */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-fed-orange to-transparent" />
            
            {/* Hover glow */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(242,101,34,0.08), transparent 60%)" }} />

            <div className="flex flex-col md:flex-row gap-8 items-center p-8 md:p-12">
              {/* Photo */}
              <div className="relative shrink-0">
                <div className="w-40 h-40 md:w-48 md:h-48 rounded-2xl overflow-hidden border-2 border-fed-orange/30 shadow-[0_0_40px_rgba(242,101,34,0.2)]">
                  <Image
                    src={FIC.photo}
                    alt={FIC.name}
                    width={192}
                    height={192}
                    className="object-cover w-full h-full"
                  />
                </div>
                {/* Decorative ring */}
                <div className="absolute -inset-2 rounded-[20px] border border-fed-orange/20 animate-pulse pointer-events-none" />
              </div>

              {/* Info */}
              <div className="text-center md:text-left">
                <span className="text-xs font-bold uppercase tracking-widest text-white/30 mb-3 block">Faculty In Charge</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {FIC.name}
                </h2>
                <p className="text-fed-orange font-semibold text-sm uppercase tracking-wider mb-2">{FIC.role}</p>
                <p className="text-white/40 text-sm mb-4">{FIC.department}</p>
                <blockquote className="text-white/70 italic leading-relaxed text-sm border-l-2 border-fed-orange/40 pl-4 mb-6">
                  "{FIC.quote}"
                </blockquote>
                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <ContactButton icon={Link} text={FIC.linkedin} size={16} className="!w-auto px-1 pr-4" />
                  <ContactButton icon={Mail} text={FIC.email} size={16} className="!w-auto px-1 pr-4" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ─── Board of Directors ─── */}
        <div className="max-w-7xl mx-auto px-6 mb-28">
          <div className="text-center mb-14">
            <span className="section-label mb-3 inline-block">Leadership</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Board of <span className="gradient-text-orange">Directors</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BOARD.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6, scale: 1.02 }}
                onClick={() => setSelectedMember(member)}
                className="relative group cursor-pointer rounded-2xl overflow-hidden border border-white/8 transition-all duration-500"
                style={{
                  background: "linear-gradient(135deg, rgba(15,10,30,0.8) 0%, rgba(10,14,28,0.9) 100%)",
                  boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
                }}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" style={{ boxShadow: "inset 0 0 30px rgba(242,101,34,0.1)" }} />
                
                {/* Gradient top bar */}
                <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, #F26522, #8B5CF6)" }} />

                <div className="p-6">
                  {/* Avatar + badge */}
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-white/10 shrink-0">
                      <Image src={member.photo} alt={member.name} width={64} height={64} className="object-cover w-full h-full" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-white text-lg leading-tight truncate" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        {member.name}
                      </h3>
                      <p className="text-fed-orange text-xs font-bold uppercase tracking-wider mt-0.5">{member.role}</p>
                      <p className="text-white/35 text-xs mt-0.5">{member.year}</p>
                    </div>
                  </div>

                  <p className="text-white/55 text-sm leading-relaxed line-clamp-3 mb-5">{member.bio}</p>

                  {/* Social + CTA */}
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      {member.linkedin && <ContactButton icon={Link} text={member.linkedin} size={12} />}
                      {member.email && <ContactButton icon={Mail} text={member.email} size={12} />}
                    </div>
                    <span className="text-xs text-white/25 group-hover:text-fed-orange transition-colors">View profile →</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ─── Core Team ─── */}
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="section-label mb-3 inline-block">The Crew</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Core <span className="gradient-text-orange">Members</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CORE.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -5 }}
                className="group flex flex-col items-center text-center p-4 rounded-2xl border border-white/8 transition-all duration-300 cursor-default"
                style={{ background: "rgba(10,14,28,0.6)" }}
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-white/10 mb-3 group-hover:border-fed-orange/30 transition-all">
                  <Image src={member.photo} alt={member.name} width={64} height={64} className="object-cover w-full h-full" />
                </div>
                <h4 className="font-bold text-white text-sm leading-tight" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{member.name}</h4>
                <p className="text-fed-orange text-[10px] font-bold uppercase tracking-wider mt-0.5">{member.role}</p>
                <p className="text-white/30 text-[10px] mt-0.5">{member.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      {/* Member Modal */}
      {selectedMember && (
        <MemberModal member={selectedMember} onClose={() => setSelectedMember(null)} />
      )}
    </div>
  );
}
