"use client";
import { motion } from "framer-motion";
import { useTheme } from "@/app/context/ThemeContext";
import { ClipboardList, Sparkles, Download } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: ClipboardList,
    title: "Enter Your Details",
    desc: "Tell us your destination, budget, number of days, travel companions and interests. Takes less than a minute!",
    color: "#f093fb",
  },
  {
    step: "02",
    icon: Sparkles,
    title: "AI Creates Your Plan",
    desc: "Our advanced AI instantly generates a complete day-wise itinerary with places, food, hotels and travel routes.",
    color: "#4facfe",
  },
  {
    step: "03",
    icon: Download,
    title: "Download & Travel",
    desc: "Review your personalized plan, make any changes, download as PDF and start your dream trip!",
    color: "#43e97b",
  },
];

export default function HowItWorks() {
  const { colors } = useTheme();

  return (
   <section id="how-it-works" className="py-20 px-4" style={{ transition: "all 0.3s ease",
      background: colors.bg === "#ffffff" || colors.bg === "#f0f4f8"
        ? "#f8faff"
        : colors.bg === "#f5e6d0" || colors.bg === "#e8d5b7"
        ? "#f0e0c8"
        : "#0d1428"
    }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold px-4 py-2 rounded-full mb-4 inline-block"
            style={{ background: "#4facfe20", color: "#4facfe" }}>
            🚀 Simple Process
          </span>
          <h2 className="text-4xl font-bold mt-4 mb-4" style={{ color: colors.text }}>
            How It Works
          </h2>
          <p className="text-lg" style={{ color: colors.subText }}>
            Plan your perfect trip in just 3 simple steps
          </p>
        </motion.div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-16 left-1/2 -translate-x-1/2 w-[60%] h-0.5"
            style={{ background: "linear-gradient(90deg, #f093fb, #4facfe, #43e97b)" }} />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="flex flex-col items-center text-center"
              >
                {/* Step Circle */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6 relative z-10 shadow-lg"
                  style={{ background: `linear-gradient(135deg, ${step.color}, ${step.color}99)` }}
                >
                  <step.icon className="w-7 h-7 text-white" />
                </motion.div>

                {/* Step Number */}
                <span className="text-5xl font-black mb-3 opacity-10" style={{ color: step.color }}>
                  {step.step}
                </span>

                <h3 className="text-xl font-bold mb-3" style={{ color: colors.text }}>
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: colors.subText }}>
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-14"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = "/plan"}
            className="text-white font-bold px-10 py-4 rounded-full text-lg shadow-2xl"
            style={{ background: "linear-gradient(135deg, #f093fb, #f5576c)" }}
          >
            Start Planning Now 🚀
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}