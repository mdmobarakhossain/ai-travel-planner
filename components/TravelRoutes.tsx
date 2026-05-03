"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bus, Train, Plane, ChevronDown, ChevronUp, Loader } from "lucide-react";

interface RouteInfo {
  route: string;
  duration: string;
  cost: string;
  tips: string;
}

interface Routes {
  bus?: RouteInfo;
  train?: RouteInfo;
  flight?: RouteInfo;
}

interface Props {
  destination: string;
  fromLocation: string;
}

export default function TravelRoutes({ destination, fromLocation }: Props) {
  const [routes, setRoutes] = useState<Routes | null>(null);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const fetchRoutes = async () => {
    if (!fromLocation || !destination) return;
    setLoading(true);
    try {
      const res = await fetch("/api/travel-routes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ from: fromLocation, to: destination }),
      });
      const data = await res.json();
      setRoutes(data.routes);
    } catch {
      alert("Could not fetch routes. Try again!");
    }
    setLoading(false);
  };

  const transportModes = [
    {
      key: "bus",
      icon: Bus,
      label: "By Bus 🚌",
      color: "#43e97b",
      bg: "#43e97b15",
      border: "#43e97b40",
    },
    {
      key: "train",
      icon: Train,
      label: "By Train 🚂",
      color: "#4facfe",
      bg: "#4facfe15",
      border: "#4facfe40",
    },
    {
      key: "flight",
      icon: Plane,
      label: "By Flight ✈️",
      color: "#f093fb",
      bg: "#f093fb15",
      border: "#f093fb40",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl overflow-hidden border border-white/10 mb-8"
      style={{ background: "linear-gradient(145deg, #1a2744, #0f172a)" }}
    >
      {/* Header */}
      <div
        className="p-6 border-b border-white/10"
        style={{ background: "linear-gradient(90deg, #43e97b15, #4facfe15)" }}
      >
        <h2 className="text-white font-bold text-2xl">
          🗺️ How to Get There
        </h2>
        <p className="text-slate-400 text-sm mt-1">
          From <span style={{ color: "#4facfe" }}>{fromLocation}</span> →{" "}
          <span style={{ color: "#f093fb" }}>{destination}</span>
        </p>
      </div>

      <div className="p-6">
        {!routes && !loading && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={fetchRoutes}
            className="w-full py-4 rounded-2xl text-white font-semibold text-lg flex items-center justify-center gap-2"
            style={{ background: "linear-gradient(135deg, #43e97b, #4facfe)" }}
          >
            <Plane className="w-5 h-5" />
            Show Travel Routes & Cost
          </motion.button>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-8 gap-3">
            <Loader className="w-8 h-8 animate-spin" style={{ color: "#4facfe" }} />
            <p className="text-slate-400">Finding best routes for you...</p>
          </div>
        )}

        {routes && (
          <div className="space-y-4">
            {transportModes.map((mode) => {
              const info = routes[mode.key as keyof Routes];
              if (!info) return null;
              const isOpen = expanded === mode.key;

              return (
                <motion.div
                  key={mode.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border overflow-hidden cursor-pointer"
                  style={{ background: mode.bg, borderColor: mode.border }}
                  onClick={() => setExpanded(isOpen ? null : mode.key)}
                >
                  {/* Mode Header */}
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ background: `${mode.color}25` }}
                      >
                        <mode.icon className="w-5 h-5" style={{ color: mode.color }} />
                      </div>
                      <div>
                        <p className="text-white font-bold">{mode.label}</p>
                        <p className="text-slate-400 text-xs">
                          ⏱️ {info.duration} • 💰 {info.cost}
                        </p>
                      </div>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    )}
                  </div>

                  {/* Expanded Content */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-4 pb-4 border-t border-white/10"
                      >
                        <div className="pt-4 space-y-3">
                          <div>
                            <p className="text-slate-400 text-xs mb-1">📍 Route</p>
                            <p className="text-white text-sm leading-relaxed">
                              {info.route}
                            </p>
                          </div>
                          <div
                            className="rounded-xl p-3"
                            style={{ background: "rgba(255,255,255,0.05)" }}
                          >
                            <p className="text-slate-400 text-xs mb-1">💡 Pro Tip</p>
                            <p className="text-slate-300 text-sm">{info.tips}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}