"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Search, Loader } from "lucide-react";
import { useDebouncedCallback } from "use-debounce";

interface Location {
  name: string;
  lat: string;
  lon: string;
}

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
}

export default function LocationSearch({ value, onChange, placeholder, label }: Props) {
  const [query, setQuery] = useState(value);
  const [results, setResults] = useState<Location[]>([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchLocation = useDebouncedCallback(async (q: string) => {
    if (q.length < 2) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/location-search?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setResults(data.results || []);
      setShowDropdown(true);
    } catch {
      setResults([]);
    }
    setLoading(false);
  }, 400);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    searchLocation(val);
  };

  const handleSelect = (loc: Location) => {
    const shortName = loc.name.split(",").slice(0, 3).join(",");
    setQuery(shortName);
    onChange(shortName);
    setShowDropdown(false);
    setResults([]);
  };

  return (
    <div ref={wrapperRef} className="relative">
      {label && (
        <label className="flex items-center gap-2 text-slate-300 mb-2 font-medium">
          <MapPin className="w-4 h-4 text-blue-400" />
          {label}
        </label>
      )}
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={handleInput}
          onFocus={() => results.length > 0 && setShowDropdown(true)}
          placeholder={placeholder || "Search location..."}
          className="w-full border rounded-xl px-4 py-3 pr-10 text-white placeholder:text-slate-500 focus:outline-none transition"
          style={{
            background: "rgba(255,255,255,0.08)",
            borderColor: "rgba(255,255,255,0.15)",
          }}
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          {loading ? (
            <Loader className="w-4 h-4 animate-spin text-slate-400" />
          ) : (
            <Search className="w-4 h-4 text-slate-400" />
          )}
        </div>
      </div>

      {/* Dropdown */}
      <AnimatePresence>
        {showDropdown && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-50 w-full mt-2 rounded-2xl border border-white/10 overflow-hidden shadow-2xl"
            style={{ background: "#1e293b" }}
          >
            {results.map((loc, i) => (
              <motion.div
                key={i}
                whileHover={{ background: "rgba(255,255,255,0.08)" }}
                onClick={() => handleSelect(loc)}
                className="flex items-start gap-3 px-4 py-3 cursor-pointer border-b border-white/5 last:border-0"
              >
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "#f093fb" }} />
                <div>
                  <p className="text-white text-sm font-medium">
                    {loc.name.split(",")[0]}
                  </p>
                  <p className="text-slate-400 text-xs">
                    {loc.name.split(",").slice(1, 4).join(",")}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}