"use client";
import { motion } from "framer-motion";
import { Plane, Sparkles, Sun, Moon, Eye, BookOpen, Menu, X } from "lucide-react";
import { useState } from "react";
import { useTheme, Theme } from "@/app/context/ThemeContext";
import { useRouter } from "next/navigation";

const themes: { key: Theme; icon: React.ReactNode; label: string; emoji: string; desc: string }[] = [
  { key: "dark", icon: <Moon className="w-4 h-4" />, label: "Dark", emoji: "🌙", desc: "Easy on eyes" },
  { key: "light", icon: <Sun className="w-4 h-4" />, label: "Light", emoji: "☀️", desc: "Bright & clear" },
  { key: "night", icon: <Eye className="w-4 h-4" />, label: "Night", emoji: "👁️", desc: "Glasses friendly" },
  { key: "sepia", icon: <BookOpen className="w-4 h-4" />, label: "Sepia", emoji: "📖", desc: "Warm & cozy" },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Plan Trip", href: "/plan" },
  { label: "Destinations", href: "/#destinations" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About", href: "/#about" },
];

export default function Navbar() {
  const { theme, setTheme, colors } = useTheme();
  const [showThemes, setShowThemes] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const router = useRouter();
  const currentTheme = themes.find((t) => t.key === theme)!;

  const handleNavClick = (href: string) => {
    setShowMenu(false);
    if (href.startsWith("/#")) {
      const id = href.replace("/#", "");
      if (window.location.pathname !== "/") {
        router.push("/");
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }, 500);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      router.push(href);
    }
  };

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="flex items-center justify-between px-8 py-4 border-b sticky top-0 z-50"
      style={{
        background: colors.navBg,
        backdropFilter: "blur(20px)",
        borderColor: colors.border,
        transition: "all 0.3s ease",
      }}
    >
      {/* Logo */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => router.push("/")}
      >
        <div className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #f093fb, #f5576c)" }}>
          <Plane className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-lg" style={{ color: colors.text }}>
          AI Travel{" "}
          <span className="text-transparent bg-clip-text"
            style={{ backgroundImage: "linear-gradient(135deg, #f093fb, #f5576c)" }}>
            Planner
          </span>
        </span>
      </motion.div>

      {/* Desktop Nav Links */}
      <div className="hidden lg:flex items-center gap-6">
        {navLinks.map((link) => (
          <motion.button
            key={link.label}
            whileHover={{ scale: 1.05 }}
            onClick={() => handleNavClick(link.href)}
            className="text-sm font-medium transition-colors hover:opacity-80"
            style={{ color: colors.subText }}
          >
            {link.label}
          </motion.button>
        ))}
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-3">
        {/* Theme Switcher */}
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowThemes(!showThemes)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium"
            style={{
              background: colors.inputBg,
              borderColor: colors.border,
              color: colors.text,
              transition: "all 0.3s ease",
            }}
          >
            {currentTheme.icon}
            <span className="hidden sm:inline">{currentTheme.label}</span>
            <span>{currentTheme.emoji}</span>
          </motion.button>

          {showThemes && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="absolute right-0 mt-2 w-48 rounded-2xl border overflow-hidden shadow-2xl z-50"
              style={{
                background: theme === "light" || theme === "sepia" ? "#ffffff" : "#1e293b",
                borderColor: colors.border,
              }}
            >
              {themes.map((t) => (
                <motion.button
                  key={t.key}
                  whileHover={{ background: "rgba(240,147,251,0.1)" }}
                  onClick={() => { setTheme(t.key); setShowThemes(false); }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm border-b last:border-0 text-left"
                  style={{
                    color: theme === "light" || theme === "sepia" ? "#1e293b" : "#ffffff",
                    borderColor: colors.border,
                    background: t.key === theme ? "rgba(240,147,251,0.15)" : "transparent",
                  }}
                >
                  <span className="text-lg">{t.emoji}</span>
                  <div>
                    <p className="font-semibold">{t.label}</p>
                    <p className="text-xs opacity-60">{t.desc}</p>
                  </div>
                  {t.key === theme && <span className="ml-auto text-pink-400">✓</span>}
                </motion.button>
              ))}
            </motion.div>
          )}
        </div>

        {/* Plan Trip Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => router.push("/plan")}
          className="hidden sm:flex items-center gap-2 text-white text-sm font-semibold px-5 py-2.5 rounded-full"
          style={{ background: "linear-gradient(135deg, #f093fb, #f5576c)" }}
        >
          <Sparkles className="w-4 h-4" />
          Plan Trip
        </motion.button>

        {/* Mobile Menu Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowMenu(!showMenu)}
          className="lg:hidden p-2 rounded-xl border"
          style={{ borderColor: colors.border, color: colors.text, background: colors.inputBg }}
        >
          {showMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      {showMenu && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 right-0 border-b shadow-xl lg:hidden"
          style={{ background: colors.navBg, borderColor: colors.border }}
        >
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="w-full text-left px-8 py-3 text-sm font-medium border-b hover:opacity-70 transition-opacity"
              style={{ color: colors.text, borderColor: colors.border }}
            >
              {link.label}
            </button>
          ))}
          <div className="px-8 py-4">
            <button
              onClick={() => { router.push("/plan"); setShowMenu(false); }}
              className="w-full py-3 rounded-xl text-white font-semibold"
              style={{ background: "linear-gradient(135deg, #f093fb, #f5576c)" }}
            >
              Plan Trip 🚀
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}