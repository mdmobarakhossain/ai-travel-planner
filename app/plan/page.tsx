"use client";
import { useState, useEffect, Suspense } from "react";
import { motion } from "framer-motion";
import { Calendar, DollarSign, Users, Heart, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import ItineraryOutput from "@/components/ItineraryOutput";
import LocationSearch from "@/components/LocationSearch";
import { useTheme } from "@/app/context/ThemeContext";
import { useSearchParams } from "next/navigation";

function PlanPageContent() {
  const { colors } = useTheme();
  const searchParams = useSearchParams();

  const [formData, setFormData] = useState({
    destination: searchParams.get("destination") || "",
    days: searchParams.get("days") || "",
    budget: searchParams.get("budget") || "",
    travelers: searchParams.get("travelers") || "solo",
    interests: searchParams.get("interests")
      ? searchParams.get("interests")!.split(",")
      : [] as string[],
  });
  const [fromLocation, setFromLocation] = useState("");
  const [itinerary, setItinerary] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFormData({
      destination: searchParams.get("destination") || "",
      days: searchParams.get("days") || "",
      budget: searchParams.get("budget") || "",
      travelers: searchParams.get("travelers") || "solo",
      interests: searchParams.get("interests")
        ? searchParams.get("interests")!.split(",")
        : [],
    });
  }, [searchParams]);

  const interestOptions = [
    "Adventure", "Food", "Culture", "Shopping",
    "Nature", "History", "Beach", "Mountains",
  ];

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleGenerate = async () => {
    if (!formData.destination || !formData.days || !formData.budget) {
      alert("Please fill all required fields!");
      return;
    }
    setLoading(true);
    setItinerary("");
    try {
      const res = await fetch("/api/generate-itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setItinerary(data.itinerary);
    } catch {
      alert("Something went wrong. Please try again!");
    }
    setLoading(false);
  };

  return (
    <main style={{ minHeight: "100vh", transition: "all 0.3s ease" }}>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl font-bold mb-3" style={{ color: colors.text }}>
            Plan Your{" "}
            <span className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(135deg, #f093fb, #4facfe)" }}>
              AI Trip
            </span>
          </h1>
          <p style={{ color: colors.subText }}>
            Fill in your details and let AI create your perfect itinerary
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-3xl p-8 space-y-6 border"
          style={{
            background: colors.cardBg,
            borderColor: colors.border,
            transition: "all 0.3s ease",
          }}
        >
          {/* From Location */}
          <LocationSearch
            value={fromLocation}
            onChange={setFromLocation}
            label="📍 Traveling From"
            placeholder="e.g. Kolkata, Mumbai, Delhi..."
          />

          {/* Destination */}
          <LocationSearch
            value={formData.destination}
            onChange={(val) => setFormData({ ...formData, destination: val })}
            label="🏁 Destination"
            placeholder="e.g. Darjeeling, Goa, Paris..."
          />

          {/* Days + Budget */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="flex items-center gap-2 mb-2 font-medium"
                style={{ color: colors.subText }}>
                <Calendar className="w-4 h-4 text-blue-400" /> Number of Days
              </label>
              <input
                type="number"
                placeholder="e.g. 3"
                value={formData.days}
                onChange={(e) => setFormData({ ...formData, days: e.target.value })}
                className="w-full rounded-xl px-4 py-3 focus:outline-none transition border"
                style={{
                  background: colors.inputBg,
                  borderColor: colors.border,
                  color: colors.text,
                  transition: "all 0.3s ease",
                }}
              />
            </div>
            <div>
              <label className="flex items-center gap-2 mb-2 font-medium"
                style={{ color: colors.subText }}>
                <DollarSign className="w-4 h-4 text-blue-400" /> Budget (₹)
              </label>
              <input
                type="number"
                placeholder="e.g. 15000"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="w-full rounded-xl px-4 py-3 focus:outline-none transition border"
                style={{
                  background: colors.inputBg,
                  borderColor: colors.border,
                  color: colors.text,
                  transition: "all 0.3s ease",
                }}
              />
            </div>
          </div>

          {/* Travelers */}
          <div>
            <label className="flex items-center gap-2 mb-2 font-medium"
              style={{ color: colors.subText }}>
              <Users className="w-4 h-4 text-blue-400" /> Travelers
            </label>
            <div className="flex gap-3 flex-wrap">
              {["solo", "couple", "family", "friends"].map((type) => (
                <button
                  key={type}
                  onClick={() => setFormData({ ...formData, travelers: type })}
                  className="px-4 py-2 rounded-xl border text-sm font-medium capitalize transition-all"
                  style={{
                    background: formData.travelers === type ? "#f093fb" : colors.inputBg,
                    borderColor: formData.travelers === type ? "#f093fb" : colors.border,
                    color: formData.travelers === type ? "#fff" : colors.subText,
                  }}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div>
            <label className="flex items-center gap-2 mb-2 font-medium"
              style={{ color: colors.subText }}>
              <Heart className="w-4 h-4 text-blue-400" /> Interests
            </label>
            <div className="flex flex-wrap gap-2">
              {interestOptions.map((interest) => (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className="px-4 py-2 rounded-xl border text-sm font-medium transition-all"
                  style={{
                    background: formData.interests.includes(interest) ? "#4facfe" : colors.inputBg,
                    borderColor: formData.interests.includes(interest) ? "#4facfe" : colors.border,
                    color: formData.interests.includes(interest) ? "#fff" : colors.subText,
                  }}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>

          {/* Generate Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGenerate}
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 text-white font-semibold py-4 rounded-2xl text-lg"
            style={{
              background: loading
                ? "rgba(255,255,255,0.1)"
                : "linear-gradient(135deg, #f093fb, #f5576c)",
              opacity: loading ? 0.7 : 1,
            }}
          >
            <Sparkles className="w-5 h-5" />
            {loading ? "✨ Generating your trip..." : "Generate My Itinerary 🚀"}
          </motion.button>
        </motion.div>

        {/* Output */}
        {itinerary && (
          <ItineraryOutput
            itinerary={itinerary}
            formData={formData}
            fromLocation={fromLocation}
          />
        )}
      </div>
    </main>
  );
}

export default function PlanPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading...</div>}>
      <PlanPageContent />
    </Suspense>
  );
}