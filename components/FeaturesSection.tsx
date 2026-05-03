"use client";
import { motion } from "framer-motion";
import { useTheme } from "@/app/context/ThemeContext";
import { Brain, Map, Hotel, Download, Globe, Clock } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Planning",
    desc: "Advanced AI creates personalized itineraries based on your budget, interests and travel style.",
    color: "#f093fb",
    bg: "#f093fb15",
  },
  {
    icon: Map,
    title: "Smart Route Planning",
    desc: "Get the best routes by bus, train or flight with estimated costs and travel tips.",
    color: "#4facfe",
    bg: "#4facfe15",
  },
  {
    icon: Hotel,
    title: "Hotel Recommendations",
    desc: "Find the perfect stay from budget to luxury hotels with direct Google Maps links.",
    color: "#43e97b",
    bg: "#43e97b15",
  },
  {
    icon: Download,
    title: "PDF Export",
    desc: "Download your complete itinerary as a beautiful PDF to access offline anytime.",
    color: "#fbbf24",
    bg: "#fbbf2415",
  },
  {
    icon: Globe,
    title: "Destination Gallery",
    desc: "Explore authentic photos of your destination — nature, culture, food and more.",
    color: "#f5576c",
    bg: "#f5576c15",
  },
  {
    icon: Clock,
    title: "Instant Generation",
    desc: "Get your complete travel plan in seconds. No waiting, no hassle, just travel!",
    color: "#a855f7",
    bg: "#a855f715",
  },
];

export default function FeaturesSection() {
  const { colors } = useTheme();

  return (
    <section className="py-20 px-4" style={{ background: colors.bg, transition: "all 0.3s ease" }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold px-4 py-2 rounded-full mb-4 inline-block"
            style={{ background: "#f093fb20", color: "#f093fb" }}>
            ✨ Everything You Need
          </span>
          <h2 className="text-4xl font-bold mt-4 mb-4" style={{ color: colors.text }}>
            Why Choose AI Travel Planner?
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: colors.subText }}>
            We combine cutting-edge AI with real travel data to give you the most
            personalized travel experience possible.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="rounded-2xl p-6 border cursor-pointer"
              style={{
                background: colors.cardBg,
                borderColor: colors.border,
                transition: "all 0.3s ease",
              }}
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: feature.bg }}>
                <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ color: colors.text }}>
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: colors.subText }}>
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}