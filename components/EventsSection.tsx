"use client";
import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import EventRegistrationModal from "./EventRegistrationModal";

const EVENTS = [
  {
    image: "/event-pitch.png",
    title: "Startup Pitch Night",
    date: "June 20, 2026",
    tag: "Flagship",
    tagColor: "#F26522",
    description: "Top founders pitch their startups to a panel of investors and industry experts.",
  },
  {
    image: "/event-workshop.png",
    title: "Innovation Sprint",
    date: "July 12, 2026",
    tag: "Workshop",
    tagColor: "#3B82F6",
    description: "48-hour intensive workshop from ideation to prototype with expert mentors.",
  },
  {
    image: "/event-networking.png",
    title: "Founders Networking",
    date: "August 5, 2026",
    tag: "Networking",
    tagColor: "#8B5CF6",
    description: "Connect with founders, mentors and investors in an exclusive evening summit.",
  },
];

function EventCard({ event, index, onRegister }: { event: typeof EVENTS[0]; index: number; onRegister: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 25 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      viewport={{ once: true }}
      onMouseMove={handleMouse}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative group"
    >
      <div
        className="relative overflow-hidden rounded-2xl h-full"
        style={{
          background: "rgba(255,255,255,0.03)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: hovered ? `0 30px 80px ${event.tagColor}25` : "none",
          transition: "box-shadow 0.4s ease",
        }}
      >
        {/* Animated border */}
        <motion.div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background: `linear-gradient(135deg, ${event.tagColor}40, transparent, ${event.tagColor}20)`,
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.4s",
          }}
        />

        {/* Image */}
        <div className="relative h-64 overflow-hidden">
          <Image
            src={event.image}
            alt={event.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to bottom, transparent 40%, rgba(5,8,22,0.95) 100%)`,
            }}
          />
          {/* Tag */}
          <div
            className="absolute top-6 left-6 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase"
            style={{
              background: `${event.tagColor}20`,
              border: `1px solid ${event.tagColor}50`,
              color: event.tagColor,
              backdropFilter: "blur(8px)",
            }}
          >
            {event.tag}
          </div>
        </div>

        {/* Content */}
        <div className="p-8 md:p-10">
          <p className="text-fed-text-secondary text-sm mb-3 tracking-widest uppercase font-semibold">
            📅 {event.date}
          </p>
          <h3
            className="text-2xl md:text-3xl font-bold text-white mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {event.title}
          </h3>
          <p className="text-fed-text-secondary text-base leading-loose mb-8">
            {event.description}
          </p>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onRegister}
            className="w-full py-3 rounded-xl text-sm font-semibold transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-fed-orange"
            style={{
              background: hovered ? `${event.tagColor}20` : "rgba(255,255,255,0.05)",
              border: `1px solid ${hovered ? event.tagColor + "60" : "rgba(255,255,255,0.1)"}`,
              color: hovered ? event.tagColor : "rgba(255,255,255,0.8)",
            }}
          >
            Register Now →
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function EventsSection() {
  const [selectedEvent, setSelectedEvent] = useState<typeof EVENTS[0] | null>(null);

  return (
    <section className="py-32 relative overflow-hidden" id="events">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 30% 50%, rgba(59,130,246,0.04) 0%, transparent 60%)",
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
            <span className="section-label">Events</span>
            <h2
              className="text-4xl md:text-6xl font-bold mt-4 mb-4"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Where Futures{" "}
              <span className="gradient-text-blue">Collide</span>
            </h2>
            <p className="text-fed-text-secondary text-lg max-w-xl mx-auto">
              Curated experiences designed to spark connections, sharpen skills, and ignite startups.
            </p>
          </motion.div>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16"
          style={{ perspective: "1200px" }}
        >
          {EVENTS.map((event, i) => (
            <EventCard key={event.title} event={event} index={i} onRegister={() => setSelectedEvent(event)} />
          ))}
        </div>

        <EventRegistrationModal 
          isOpen={!!selectedEvent} 
          onClose={() => setSelectedEvent(null)} 
          event={selectedEvent} 
        />
      </div>
    </section>
  );
}
