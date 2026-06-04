"use client";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import FeatureModal, { FeatureDetails } from "./FeatureModal";
import ElectricBorder from "./ElectricBorder";

const CARDS: FeatureDetails[] = [
  {
    title: "Innovation",
    description: "Fostering breakthrough ideas and disruptive thinking in a supportive environment.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <circle cx="24" cy="20" r="10" stroke="#F26522" strokeWidth="2" fill="none">
          <animate attributeName="r" values="10;12;10" dur="2s" repeatCount="indefinite" />
        </circle>
        <path d="M20 30v4a4 4 0 008 0v-4" stroke="#F26522" strokeWidth="2" strokeLinecap="round" />
        <line x1="24" y1="6" x2="24" y2="4" stroke="#F26522" strokeWidth="2" strokeLinecap="round">
          <animate attributeName="y2" values="4;2;4" dur="1.5s" repeatCount="indefinite" />
        </line>
        <line x1="36" y1="8" x2="37.5" y2="6.5" stroke="#F26522" strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="8" x2="10.5" y2="6.5" stroke="#F26522" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    color: "#F26522",
    gradient: "from-orange-500/10 to-orange-600/5",
    details: {
      practicalApplication: "Join our dedicated makerspaces and ideation labs where raw ideas are transformed into viable prototypes through structured design thinking workshops and rapid prototyping tools.",
      benefits: [
        "24/7 access to state-of-the-art incubation labs.",
        "Monthly hackathons and innovation challenges.",
        "Seed grants for top prototype concepts."
      ],
      ctaText: "Explore Makerspaces",
      stats: [{ label: "Prototypes Built", value: "500+" }, { label: "Patents Filed", value: "50+" }]
    }
  },
  {
    title: "Mentorship",
    description: "Guidance from industry veterans and successful founders who've been there.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <circle cx="18" cy="18" r="7" stroke="#3B82F6" strokeWidth="2" />
        <circle cx="32" cy="18" r="5" stroke="#3B82F6" strokeWidth="2" strokeDasharray="2 2">
          <animateTransform attributeName="transform" type="rotate" from="0 32 18" to="360 32 18" dur="4s" repeatCount="indefinite" />
        </circle>
        <path d="M6 38c0-6.627 5.373-12 12-12s12 5.373 12 12" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 30c3.314 0 6 2.686 6 6" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    color: "#3B82F6",
    gradient: "from-blue-500/10 to-blue-600/5",
    details: {
      practicalApplication: "Get paired 1-on-1 with industry veterans, alumni founders, and domain experts who provide actionable feedback, strategic direction, and help you avoid common startup pitfalls.",
      benefits: [
        "Bi-weekly personalized mentoring sessions.",
        "Access to a global network of 200+ industry experts.",
        "Specialized guidance on legal, tech, and marketing."
      ],
      ctaText: "Meet our Mentors",
      stats: [{ label: "Active Mentors", value: "120+" }, { label: "Mentoring Hours", value: "10k+" }]
    }
  },
  {
    title: "Networking",
    description: "Build meaningful connections with peers, mentors, and industry leaders.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <circle cx="24" cy="24" r="4" fill="#8B5CF6">
          <animate attributeName="r" values="4;5;4" dur="1.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="10" cy="14" r="4" fill="#8B5CF6" opacity="0.7" />
        <circle cx="38" cy="14" r="4" fill="#8B5CF6" opacity="0.7" />
        <circle cx="10" cy="34" r="4" fill="#8B5CF6" opacity="0.7" />
        <circle cx="38" cy="34" r="4" fill="#8B5CF6" opacity="0.7" />
        <line x1="14" y1="16" x2="20" y2="22" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.6">
          <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2s" repeatCount="indefinite" />
        </line>
        <line x1="34" y1="16" x2="28" y2="22" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.6">
          <animate attributeName="opacity" values="0.6;0.3;0.6" dur="2s" repeatCount="indefinite" />
        </line>
        <line x1="14" y1="32" x2="20" y2="26" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.6">
          <animate attributeName="opacity" values="0.8;0.3;0.8" dur="2s" repeatCount="indefinite" />
        </line>
        <line x1="34" y1="32" x2="28" y2="26" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.6">
          <animate attributeName="opacity" values="0.4;0.9;0.4" dur="2s" repeatCount="indefinite" />
        </line>
      </svg>
    ),
    color: "#8B5CF6",
    gradient: "from-purple-500/10 to-purple-600/5",
    details: {
      practicalApplication: "Immerse yourself in a vibrant community. Attend exclusive founder mixers, industry panel discussions, and closed-door investor meetups designed to build your social capital.",
      benefits: [
        "Invitations to quarterly Founder Retreats.",
        "Access to private Discord and Telegram communities.",
        "Direct introductions to potential co-founders and early hires."
      ],
      ctaText: "Join the Community",
      stats: [{ label: "Community Members", value: "5,000+" }, { label: "Annual Events", value: "40+" }]
    }
  },
  {
    title: "Funding",
    description: "Access to investor networks, pitch competitions, and funding opportunities.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path d="M24 8v32M16 16h12a8 8 0 010 16H16" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="24" r="18" stroke="#10B981" strokeWidth="1" strokeDasharray="4 4">
          <animateTransform attributeName="transform" type="rotate" from="0 24 24" to="360 24 24" dur="8s" repeatCount="indefinite" />
        </circle>
      </svg>
    ),
    color: "#10B981",
    gradient: "from-emerald-500/10 to-emerald-600/5",
    details: {
      practicalApplication: "Navigate the fundraising maze with confidence. We help you refine your pitch deck, calculate your valuation, and put you in front of top-tier Angel Investors and VC firms.",
      benefits: [
        "Guaranteed pitch opportunities at our Demo Days.",
        "Access to KIIT TBI's seed funding programs.",
        "Comprehensive term-sheet negotiation support."
      ],
      ctaText: "View Funding Options",
      stats: [{ label: "Funds Raised", value: "$10M+" }, { label: "Startups Funded", value: "100+" }]
    }
  },
  {
    title: "Leadership",
    description: "Develop the mindset and skills to lead teams and drive transformational change.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <polygon points="24,6 28,18 42,18 31,26 35,38 24,30 13,38 17,26 6,18 20,18" stroke="#F59E0B" strokeWidth="1.5" fill="none">
          <animate attributeName="stroke-width" values="1.5;2.5;1.5" dur="2s" repeatCount="indefinite" />
        </polygon>
        <polygon points="24,10 27,19 37,19 29,25 32,34 24,28 16,34 19,25 11,19 21,19" fill="#F59E0B" opacity="0.4">
          <animate attributeName="opacity" values="0.3;0.6;0.3" dur="2s" repeatCount="indefinite" />
        </polygon>
      </svg>
    ),
    color: "#F59E0B",
    gradient: "from-amber-500/10 to-amber-600/5",
    details: {
      practicalApplication: "Transition from a builder to a visionary leader. Our leadership track offers executive coaching, conflict resolution training, and team-building frameworks.",
      benefits: [
        "Exclusive workshops on culture-building and hiring.",
        "Peer-to-peer founder support groups.",
        "Public speaking and media training."
      ],
      ctaText: "Develop your Skills",
      stats: [{ label: "Founders Trained", value: "300+" }, { label: "Leadership Bootcamps", value: "15+" }]
    }
  },
  {
    title: "Incubation",
    description: "A full-stack incubation program from idea validation to market launch.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
        <path d="M24 40V28M24 28C24 28 16 24 16 16a8 8 0 0116 0c0 8-8 12-8 12z" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <animate attributeName="stroke-dasharray" values="0 100;100 100" dur="2s" repeatCount="indefinite" />
        </path>
        <ellipse cx="24" cy="40" rx="8" ry="2" stroke="#EC4899" strokeWidth="1.5" />
      </svg>
    ),
    color: "#EC4899",
    gradient: "from-pink-500/10 to-pink-600/5",
    details: {
      practicalApplication: "A structured 12-week accelerator program that takes your MVP to Product-Market Fit. Includes free cloud credits, legal incorporation support, and dedicated office space.",
      benefits: [
        "Free physical workspace for your entire team.",
        "$100k+ in AWS, Google Cloud, and Stripe credits.",
        "End-to-end support for company registration and IP filing."
      ],
      ctaText: "Apply for Incubation",
      stats: [{ label: "Incubated Startups", value: "250+" }, { label: "Survival Rate", value: "85%" }]
    }
  },
];

function FeatureCard({ card, index, onSelect }: { card: FeatureDetails; index: number; onSelect: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 150, damping: 20 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      onClick={onSelect}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className="h-full"
    >
      <ElectricBorder
        color={card.color}
        speed={1}
        chaos={0.15}
        borderRadius={16}
        className="w-full h-full"
      >
        <motion.div
          className={`glass border-gradient-animated rounded-2xl p-6 h-full cursor-pointer group relative overflow-hidden`}
          whileHover={{
            y: -8,
            boxShadow: `0 20px 60px ${card.color}30`,
            borderColor: `${card.color}40`,
          }}
          transition={{ duration: 0.3 }}
        >
          {/* Background gradient */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}
          />

          {/* Glow orb */}
          <div
            className="absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"
            style={{ background: card.color }}
          />

          <div className="relative z-10">
            {/* Icon */}
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center mb-5"
              style={{
                background: `${card.color}15`,
                border: `1px solid ${card.color}30`,
              }}
            >
              {card.icon}
            </div>

            <h3
              className="text-xl font-bold text-white mb-3"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {card.title}
            </h3>
            <p className="text-fed-text-secondary text-sm leading-relaxed">
              {card.description}
            </p>

            {/* Arrow */}
            <div
              className="mt-4 flex items-center gap-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ color: card.color }}
            >
              <span>Learn More</span>
              <motion.span animate={{ x: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
                →
              </motion.span>
            </div>
          </div>
        </motion.div>
      </ElectricBorder>
    </motion.div>
  );
}

export default function FeatureCards() {
  const [selectedFeature, setSelectedFeature] = useState<FeatureDetails | null>(null);

  return (
    <>
      <section className="py-32 relative overflow-hidden" id="features">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at 80% 20%, rgba(139,92,246,0.05) 0%, transparent 50%), radial-gradient(ellipse at 20% 80%, rgba(59,130,246,0.05) 0%, transparent 50%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <span className="section-label">What We Offer</span>
              <h2
                className="text-4xl md:text-6xl font-bold mt-4 mb-4"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Built For{" "}
                <span className="gradient-text-blue">Builders</span>
              </h2>
              <p className="text-fed-text-secondary text-lg max-w-xl mx-auto">
                Everything you need to go from idea to impact — in one ecosystem.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: "1000px" }}>
            {CARDS.map((card, i) => (
              <FeatureCard key={card.title} card={card} index={i} onSelect={() => setSelectedFeature(card)} />
            ))}
          </div>
        </div>
      </section>

      <FeatureModal 
        isOpen={!!selectedFeature} 
        onClose={() => setSelectedFeature(null)} 
        feature={selectedFeature} 
      />
    </>
  );
}
