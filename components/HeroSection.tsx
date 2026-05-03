"use client";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Sparkles, Globe, Star, Coffee, Heart, MapPin, Camera, Compass } from "lucide-react";
import { useTheme } from "@/app/context/ThemeContext";

const floatingCards = [
  { emoji: "🏔️", text: "Darjeeling", sub: "3 Days • ₹8K", x: "5%", y: "20%", delay: 0 },
  { emoji: "🏖️", text: "Goa", sub: "5 Days • ₹12K", x: "80%", y: "15%", delay: 0.5 },
  { emoji: "❄️", text: "Manali", sub: "4 Days • ₹10K", x: "8%", y: "65%", delay: 1 },
  { emoji: "🌴", text: "Kerala", sub: "6 Days • ₹15K", x: "78%", y: "60%", delay: 1.5 },
  
];

export default function HeroSection() {
  const router = useRouter();
  const { colors } = useTheme();

  return (
    <section className="relative flex flex-col items-center justify-center min-h-[92vh] px-4 text-center overflow-hidden"
      style={{ background: colors.bg, transition: "all 0.3s ease" }}>

      {/* Floating Destination Cards */}
      {floatingCards.map((card, i) => (
        <motion.div
          key={i}
          className="absolute hidden lg:flex items-center gap-2 px-3 py-2 rounded-2xl border shadow-lg"
          style={{
            left: card.x,
            top: card.y,
            background: colors.cardBg,
            borderColor: colors.border,
            zIndex: 1,
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -10, 0],
          }}
          transition={{
            opacity: { delay: card.delay, duration: 0.5 },
            scale: { delay: card.delay, duration: 0.5 },
            y: { delay: card.delay, duration: 3, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <span className="text-xl">{card.emoji}</span>
          <div className="text-left">
            <p className="text-xs font-bold" style={{ color: colors.text }}>{card.text}</p>
            <p className="text-xs" style={{ color: colors.subText }}>{card.sub}</p>
          </div>
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-2 border rounded-full px-5 py-2 mb-8 mx-auto w-fit"
          style={{ background: "#f093fb15", borderColor: "#f093fb40" }}
        >
          <Sparkles className="w-4 h-4" style={{ color: "#f093fb" }} />
          <span className="text-sm font-medium" style={{ color: "#f093fb" }}>
            AI Powered • Smart • 100% Free
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-black mb-6 leading-tight"
          style={{ color: colors.text }}
        >
          Your Dream Trip,
          <br />
          <span className="text-transparent bg-clip-text"
            style={{ backgroundImage: "linear-gradient(135deg, #f093fb, #f5576c, #4facfe)" }}>
            Planned by AI ✈️
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: colors.subText }}
        >
          Tell us your <span style={{ color: "#f093fb", fontWeight: 600 }}>budget</span>,{" "}
          <span style={{ color: "#4facfe", fontWeight: 600 }}>destination</span> &{" "}
          <span style={{ color: "#43e97b", fontWeight: 600 }}>interests</span> — get a
          complete personalized travel plan in seconds! 🌟
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(240,147,251,0.3)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push("/plan")}
            className="flex items-center justify-center gap-2 text-white font-bold px-10 py-4 rounded-full text-lg shadow-2xl"
            style={{ background: "linear-gradient(135deg, #f093fb, #f5576c)" }}
          >
            <Sparkles className="w-5 h-5" />
            Plan My Trip 🚀
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" })}
            className="flex items-center justify-center gap-2 font-semibold px-10 py-4 rounded-full text-lg border"
            style={{ borderColor: colors.border, color: colors.text, background: colors.inputBg }}
          >
            <Globe className="w-5 h-5" />
            Explore Destinations 🗺️
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-6 md:gap-10"
        >
          {[
            { icon: MapPin, label: "50+ Destinations", color: "#f093fb" },
            { icon: Star, label: "4.9★ Rated", color: "#fbbf24" },
            { icon: Heart, label: "10K+ Happy Travelers", color: "#f5576c" },
            { icon: Coffee, label: "100% Free", color: "#43e97b" },
            { icon: Camera, label: "Real Photos", color: "#4facfe" },
            { icon: Compass, label: "Smart Routes", color: "#a855f7" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.1 }}
              whileHover={{ scale: 1.1 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: `${item.color}20`, border: `1px solid ${item.color}40` }}>
                <item.icon className="w-5 h-5" style={{ color: item.color }} />
              </div>
              <span className="text-xs font-medium" style={{ color: colors.subText }}>
                {item.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}