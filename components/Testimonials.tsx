"use client";
import { motion } from "framer-motion";
import { useTheme } from "@/app/context/ThemeContext";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Mumbai, India",
    avatar: "PS",
    rating: 5,
    trip: "Darjeeling Trip",
    review: "This AI planner saved me hours of research! The itinerary was perfect — day-wise plan, hotel suggestions and even the travel routes were spot on. Highly recommend!",
    color: "#f093fb",
  },
  {
    name: "Rahul Das",
    location: "Kolkata, India",
    avatar: "RD",
    rating: 5,
    trip: "Goa Trip",
    review: "I was skeptical at first but this blew my mind! Generated a complete 5-day Goa plan with budget breakdown in seconds. The PDF download feature is super useful!",
    color: "#4facfe",
  },
  {
    name: "Sneha Patel",
    location: "Ahmedabad, India",
    avatar: "SP",
    rating: 5,
    trip: "Manali Trip",
    review: "The travel route suggestions were amazing — it showed me bus, train and flight options with costs! Saved so much time planning our family trip to Manali.",
    color: "#43e97b",
  },
  {
    name: "Arjun Mehta",
    location: "Delhi, India",
    avatar: "AM",
    rating: 5,
    trip: "Kerala Trip",
    review: "Best travel planning tool I have ever used. The destination gallery photos gave me a real feel of Kerala before visiting. The AI truly understands travel!",
    color: "#fbbf24",
  },
  {
    name: "Divya Nair",
    location: "Bangalore, India",
    avatar: "DN",
    rating: 5,
    trip: "Jaipur Trip",
    review: "Planning a solo trip was always stressful but this made it so easy! The hotel recommendations with Google Maps links were incredibly helpful. 10/10!",
    color: "#f5576c",
  },
  {
    name: "Amit Roy",
    location: "Siliguri, India",
    avatar: "AR",
    rating: 5,
    trip: "Sikkim Trip",
    review: "The dark mode is a great touch for late night planning! The AI gave me authentic local food suggestions and hidden gems that I would never have found otherwise.",
    color: "#a855f7",
  },
];

export default function Testimonials() {
  const { colors } = useTheme();

  return (
    <section className="py-20 px-4" style={{
      transition: "all 0.3s ease",
      background: colors.bg === "#ffffff" || colors.bg === "#f0f4f8"
        ? "#f8faff"
        : colors.bg === "#f5e6d0" || colors.bg === "#e8d5b7"
        ? "#f0e0c8"
        : "#0d1428"
    }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold px-4 py-2 rounded-full mb-4 inline-block"
            style={{ background: "#fbbf2420", color: "#fbbf24" }}>
            ⭐ Happy Travelers
          </span>
          <h2 className="text-4xl font-bold mt-4 mb-4" style={{ color: colors.text }}>
            What Our Travelers Say
          </h2>
          <p className="text-lg" style={{ color: colors.subText }}>
            Join thousands of happy travelers who planned their perfect trip with us
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="rounded-2xl p-6 border relative"
              style={{ background: colors.cardBg, borderColor: colors.border }}
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 mb-4 opacity-30" style={{ color: t.color }} />

              {/* Stars */}
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4" style={{ color: "#fbbf24", fill: "#fbbf24" }} />
                ))}
              </div>

              {/* Review */}
              <p className="text-sm leading-relaxed mb-6" style={{ color: colors.subText }}>
                "{t.review}"
              </p>

              {/* Trip Badge */}
              <span className="text-xs px-3 py-1 rounded-full mb-4 inline-block"
                style={{ background: `${t.color}20`, color: t.color }}>
                ✈️ {t.trip}
              </span>

              {/* User */}
              <div className="flex items-center gap-3 mt-4 pt-4 border-t"
                style={{ borderColor: colors.border }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm"
                  style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}99)` }}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-sm" style={{ color: colors.text }}>{t.name}</p>
                  <p className="text-xs" style={{ color: colors.subText }}>{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}