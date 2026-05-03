"use client";
import { motion } from "framer-motion";
import { useTheme } from "@/app/context/ThemeContext";
import { useRouter } from "next/navigation";
import { MapPin, Star } from "lucide-react";

const destinations = [
  {
    name: "Darjeeling",
    state: "West Bengal",
    emoji: "🏔️",
    tags: ["Nature", "Tea Gardens", "Mountains"],
    rating: "4.8",
    budget: "8000",
    days: "3",
    travelers: "solo",
    interests: ["Nature", "Food"],
    image: "https://picsum.photos/seed/darjeeling/400/300",
  },
  {
    name: "Goa",
    state: "Goa",
    emoji: "🏖️",
    tags: ["Beach", "Nightlife", "Food"],
    rating: "4.7",
    budget: "12000",
    days: "5",
    travelers: "friends",
    interests: ["Beach", "Food"],
    image: "https://picsum.photos/seed/goa-beach/400/300",
  },
  {
    name: "Manali",
    state: "Himachal Pradesh",
    emoji: "❄️",
    tags: ["Snow", "Adventure", "Nature"],
    rating: "4.9",
    budget: "10000",
    days: "4",
    travelers: "couple",
    interests: ["Adventure", "Nature", "Mountains"],
    image: "https://picsum.photos/seed/manali/400/300",
  },
  {
    name: "Jaipur",
    state: "Rajasthan",
    emoji: "🏰",
    tags: ["Culture", "History", "Food"],
    rating: "4.6",
    budget: "9000",
    days: "3",
    travelers: "family",
    interests: ["Culture", "History"],
    image: "https://picsum.photos/seed/jaipur/400/300",
  },
  {
    name: "Kerala",
    state: "God's Own Country",
    emoji: "🌴",
    tags: ["Backwaters", "Nature", "Food"],
    rating: "4.8",
    budget: "11000",
    days: "6",
    travelers: "couple",
    interests: ["Nature", "Food", "Culture"],
    image: "https://picsum.photos/seed/kerala/400/300",
  },
  {
    name: "Varanasi",
    state: "Uttar Pradesh",
    emoji: "🛕",
    tags: ["Spiritual", "Culture", "History"],
    rating: "4.7",
    budget: "7000",
    days: "3",
    travelers: "solo",
    interests: ["Culture", "History"],
    image: "https://picsum.photos/seed/varanasi/400/300",
  },
  {
    name: "Sikkim",
    state: "Northeast India",
    emoji: "🗻",
    tags: ["Mountains", "Nature", "Adventure"],
    rating: "4.9",
    budget: "12000",
    days: "5",
    travelers: "friends",
    interests: ["Nature", "Adventure", "Mountains"],
    image: "https://picsum.photos/seed/sikkim/400/300",
  },
  {
    name: "Agra",
    state: "Uttar Pradesh",
    emoji: "🕌",
    tags: ["History", "Culture", "Architecture"],
    rating: "4.5",
    budget: "6000",
    days: "2",
    travelers: "couple",
    interests: ["History", "Culture"],
    image: "https://picsum.photos/seed/agra/400/300",
  },
  {
    name: "Ooty",
    state: "Tamil Nadu",
    emoji: "🌿",
    tags: ["Nature", "Hills", "Tea Gardens"],
    rating: "4.6",
    budget: "8000",
    days: "3",
    travelers: "family",
    interests: ["Nature", "Food"],
    image: "https://picsum.photos/seed/ooty/400/300",
  },
  {
    name: "Andaman",
    state: "Island Territory",
    emoji: "🏝️",
    tags: ["Beach", "Diving", "Nature"],
    rating: "4.9",
    budget: "20000",
    days: "7",
    travelers: "couple",
    interests: ["Beach", "Adventure", "Nature"],
    image: "https://picsum.photos/seed/andaman/400/300",
  },
  {
    name: "Rishikesh",
    state: "Uttarakhand",
    emoji: "🧘",
    tags: ["Spiritual", "Adventure", "Nature"],
    rating: "4.7",
    budget: "8000",
    days: "4",
    travelers: "solo",
    interests: ["Adventure", "Nature", "Culture"],
    image: "https://picsum.photos/seed/rishikesh/400/300",
  },
  {
    name: "Mysore",
    state: "Karnataka",
    emoji: "👑",
    tags: ["Culture", "History", "Food"],
    rating: "4.6",
    budget: "7000",
    days: "3",
    travelers: "family",
    interests: ["Culture", "History", "Food"],
    image: "https://picsum.photos/seed/mysore/400/300",
  },
];

export default function PopularDestinations() {
  const { colors } = useTheme();
  const router = useRouter();

  const handleSelect = (dest: typeof destinations[0]) => {
    const params = new URLSearchParams({
      destination: dest.name,
      budget: dest.budget,
      days: dest.days,
      travelers: dest.travelers,
      interests: dest.interests.join(","),
    });
    router.push(`/plan?${params.toString()}`);
  };

  return (
    <section id="destinations" className="py-20 px-4" style={{ background: colors.bg, transition: "all 0.3s ease" }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold px-4 py-2 rounded-full mb-4 inline-block"
            style={{ background: "#43e97b20", color: "#43e97b" }}>
            🌍 Top Picks
          </span>
          <h2 className="text-4xl font-bold mt-4 mb-4" style={{ color: colors.text }}>
            Popular Destinations
          </h2>
          <p className="text-lg" style={{ color: colors.subText }}>
            Click any destination to instantly start planning your trip!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.1 }}
              whileHover={{ scale: 1.03, y: -8 }}
              className="rounded-3xl overflow-hidden border cursor-pointer shadow-lg"
              style={{ borderColor: colors.border }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://picsum.photos/seed/${dest.name}/400/300`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md rounded-full px-3 py-1 flex items-center gap-1">
                  <Star className="w-3 h-3" style={{ color: "#fbbf24", fill: "#fbbf24" }} />
                  <span className="text-white text-xs font-bold">{dest.rating}</span>
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="text-3xl">{dest.emoji}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5" style={{ background: colors.cardBg }}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold" style={{ color: colors.text }}>
                      {dest.name}
                    </h3>
                    <p className="text-xs flex items-center gap-1" style={{ color: colors.subText }}>
                      <MapPin className="w-3 h-3" /> {dest.state}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs" style={{ color: colors.subText }}>From</p>
                    <p className="font-bold text-sm" style={{ color: "#4facfe" }}>₹{parseInt(dest.budget).toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {dest.tags.map((tag, j) => (
                    <span key={j} className="text-xs px-2 py-1 rounded-full"
                      style={{ background: "#f093fb15", color: "#f093fb" }}>
                      {tag}
                    </span>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSelect(dest)}
                  className="w-full py-2.5 rounded-xl text-white text-sm font-semibold"
                  style={{ background: "linear-gradient(135deg, #f093fb, #f5576c)" }}
                >
                  Plan This Trip ✈️
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}