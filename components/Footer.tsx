"use client";
import { motion } from "framer-motion";
import { useTheme } from "@/app/context/ThemeContext";
import { Plane, Heart, Mail, GitBranch, Globe } from "lucide-react";
import { useEffect } from "react";

export default function Footer() {
  const { colors } = useTheme();

  // Hide Next.js N button
  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      nextjs-portal { display: none !important; }
      #__next-build-watcher { display: none !important; }
      [data-nextjs-dialog-overlay] { display: none !important; }
    `;
    document.head.appendChild(style);

    // Also try to hide the N button directly
    const hideN = () => {
      const portals = document.querySelectorAll("nextjs-portal");
      portals.forEach((el) => {
        (el as HTMLElement).style.display = "none";
      });
    };
    hideN();
    const interval = setInterval(hideN, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="py-12 px-4 border-t" style={{
      background: colors.bg,
      borderColor: colors.border,
      transition: "all 0.3s ease"
    }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">

          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #f093fb, #f5576c)" }}>
                <Plane className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-xl" style={{ color: colors.text }}>
                AI Travel Planner
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-4" style={{ color: colors.subText }}>
              Plan your perfect trip with the power of AI. Get personalized itineraries,
              hotel recommendations, travel routes and more — completely free!
            </p>
            <div className="flex gap-3">
              {[
                { icon: GitBranch, label: "GitHub" },
                { icon: Globe, label: "Website" },
                { icon: Mail, label: "Email" },
              ].map((item, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-xl flex items-center justify-center border"
                  style={{ borderColor: colors.border, background: colors.inputBg }}
                >
                  <item.icon className="w-4 h-4" style={{ color: colors.subText }} />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4" style={{ color: colors.text }}>Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "Plan a Trip", href: "/plan" },
                { label: "Popular Destinations", href: "/#destinations" },
                { label: "How It Works", href: "/#how-it-works" },
                { label: "About Us", href: "/#about" },
              ].map((link, i) => (
                <li key={i}>
                  <a href={link.href}
                    className="text-sm hover:underline transition-colors"
                    style={{ color: colors.subText }}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Destinations */}
          <div>
            <h4 className="font-bold mb-4" style={{ color: colors.text }}>Top Destinations</h4>
            <ul className="space-y-2">
              {[
                "Darjeeling 🏔️",
                "Goa 🏖️",
                "Manali ❄️",
                "Jaipur 🏰",
                "Kerala 🌴",
                "Sikkim 🗻",
              ].map((dest, i) => (
                <li key={i}>
                  <a href="/plan"
                    className="text-sm hover:underline transition-colors"
                    style={{ color: colors.subText }}>
                    {dest}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderColor: colors.border }}>
          <p className="text-sm flex items-center gap-1" style={{ color: colors.subText }}>
            Made with <Heart className="w-4 h-4 text-red-400 fill-red-400" /> by{" "}
            <span className="font-semibold" style={{ color: colors.text }}>
              Md Mobarak Hossain
            </span>
          </p>
          <p className="text-sm font-semibold" style={{ color: colors.subText }}>
            © 2026 AI Travel Planner. All rights reserved.
          </p>
          <div className="flex gap-4">
            {["Privacy Policy", "Terms of Use"].map((item, i) => (
              <a key={i} href="#"
                className="text-xs hover:underline"
                style={{ color: colors.subText }}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}