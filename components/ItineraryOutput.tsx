"use client";
import { motion } from "framer-motion";
import { MapPin, Calendar, DollarSign, Users, Download, Share2, Hotel, Camera, Star, ExternalLink } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useRef, useState, useEffect } from "react";
import TravelRoutes from "@/components/TravelRoutes";
import { useTheme } from "@/app/context/ThemeContext";

interface Props {
  itinerary: string;
  fromLocation: string;
  formData: {
    destination: string;
    days: string;
    budget: string;
    travelers: string;
    interests: string[];
  };
}

const getHotels = (destination: string) => [
  {
    name: `The Grand ${destination}`,
    type: "Luxury",
    price: "₹4500/night",
    rating: "4.8",
    mapUrl: `https://www.google.com/maps/search/luxury+hotels+in+${encodeURIComponent(destination)}`,
  },
  {
    name: `${destination} Premium Inn`,
    type: "Premium",
    price: "₹3200/night",
    rating: "4.6",
    mapUrl: `https://www.google.com/maps/search/premium+hotels+in+${encodeURIComponent(destination)}`,
  },
  {
    name: `${destination} Comfort Stay`,
    type: "Mid-range",
    price: "₹2000/night",
    rating: "4.3",
    mapUrl: `https://www.google.com/maps/search/hotels+in+${encodeURIComponent(destination)}`,
  },
  {
    name: `Budget Inn ${destination}`,
    type: "Budget",
    price: "₹800/night",
    rating: "4.1",
    mapUrl: `https://www.google.com/maps/search/budget+hotels+in+${encodeURIComponent(destination)}`,
  },
];

export default function ItineraryOutput({ itinerary, formData, fromLocation }: Props) {
  const printRef = useRef<HTMLDivElement>(null);
  const [photos, setPhotos] = useState<string[]>([]);
  const { colors } = useTheme();
  const hotels = getHotels(formData.destination);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const searchTerms = [
          `${formData.destination} landscape`,
          `${formData.destination} tourism`,
          `${formData.destination} street`,
          `${formData.destination} nature`,
          `${formData.destination} food`,
          `${formData.destination} people`,
          `${formData.destination} village`,
          `${formData.destination} mountain`,
        ];

        const fetchCommonsPhoto = async (term: string): Promise<string | null> => {
          try {
            const res = await fetch(
              `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(term)}&srnamespace=6&srlimit=5&format=json&origin=*`
            );
            const data = await res.json();
            const hits = data?.query?.search || [];

            for (const hit of hits) {
              if (
                hit.title.toLowerCase().includes(".jpg") ||
                hit.title.toLowerCase().includes(".jpeg") ||
                hit.title.toLowerCase().includes(".png")
              ) {
                const imgRes = await fetch(
                  `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(hit.title)}&prop=imageinfo&iiprop=url|mime|width|height&format=json&origin=*`
                );
                const imgData = await imgRes.json();
                const pages = imgData?.query?.pages;
                if (!pages) continue;
                const page = Object.values(pages)[0] as {
                  imageinfo?: Array<{ url: string; mime: string; width: number; height: number }>;
                };
                const info = page?.imageinfo?.[0];
                if (
                  info?.mime === "image/jpeg" &&
                  info.width > 500 &&
                  info.height > 300 &&
                  !info.url.includes("Logo") &&
                  !info.url.includes("logo") &&
                  !info.url.includes("icon") &&
                  !info.url.includes("map") &&
                  !info.url.includes("Map")
                ) {
                  return info.url;
                }
              }
            }
            return null;
          } catch {
            return null;
          }
        };

        const results = await Promise.all(searchTerms.map(fetchCommonsPhoto));
        const validPhotos = results.filter(Boolean) as string[];

        if (validPhotos.length >= 3) {
          setPhotos(validPhotos);
        } else {
          setPhotos(Array.from({ length: 8 }, (_, i) =>
            `https://picsum.photos/seed/${formData.destination}-${i + 1}/600/400`
          ));
        }
      } catch {
        setPhotos(Array.from({ length: 8 }, (_, i) =>
          `https://picsum.photos/seed/${formData.destination}${i + 1}/600/400`
        ));
      }
    };
    fetchPhotos();
  }, [formData.destination]);

  const handleDownloadPDF = async () => {
    try {
      const { default: jsPDF } = await import("jspdf");
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const margin = 15;
      const maxWidth = pageWidth - margin * 2;
      let y = 20;

      pdf.setFillColor(10, 15, 30);
      pdf.rect(0, 0, pageWidth, pdf.internal.pageSize.getHeight(), "F");

      pdf.setFontSize(22);
      pdf.setTextColor(240, 147, 251);
      pdf.text(`${formData.destination} Trip Itinerary`, margin, y);
      y += 12;

      pdf.setFontSize(11);
      pdf.setTextColor(203, 213, 225);
      pdf.text(`${formData.days} Days  |  Rs.${formData.budget}  |  ${formData.travelers}`, margin, y);
      y += 8;

      if (fromLocation) {
        pdf.text(`From: ${fromLocation} to ${formData.destination}`, margin, y);
        y += 8;
      }

      if (formData.interests.length > 0) {
        pdf.text(`Interests: ${formData.interests.join(", ")}`, margin, y);
        y += 8;
      }

      pdf.setDrawColor(100, 100, 150);
      pdf.line(margin, y, pageWidth - margin, y);
      y += 10;

      const lines = itinerary.split("\n");
      for (const line of lines) {
        if (y > 270) {
          pdf.addPage();
          pdf.setFillColor(10, 15, 30);
          pdf.rect(0, 0, pageWidth, pdf.internal.pageSize.getHeight(), "F");
          y = 20;
        }

        const clean = line.replace(/\*\*/g, "").replace(/#{1,4} /g, "").trim();
        if (!clean) { y += 4; continue; }

        if (line.startsWith("# ")) {
          pdf.setFontSize(16);
          pdf.setTextColor(240, 147, 251);
        } else if (line.startsWith("## ")) {
          pdf.setFontSize(14);
          pdf.setTextColor(251, 191, 36);
        } else if (line.startsWith("### ")) {
          pdf.setFontSize(12);
          pdf.setTextColor(79, 172, 254);
        } else if (line.startsWith("#### ")) {
          pdf.setFontSize(11);
          pdf.setTextColor(67, 233, 123);
        } else {
          pdf.setFontSize(10);
          pdf.setTextColor(203, 213, 225);
        }

        const wrapped = pdf.splitTextToSize(clean, maxWidth);
        pdf.text(wrapped, margin, y);
        y += wrapped.length * 6;
      }

      if (y > 240) {
        pdf.addPage();
        pdf.setFillColor(10, 15, 30);
        pdf.rect(0, 0, pageWidth, pdf.internal.pageSize.getHeight(), "F");
        y = 20;
      }

      y += 6;
      pdf.setDrawColor(100, 100, 150);
      pdf.line(margin, y, pageWidth - margin, y);
      y += 10;

      pdf.setFontSize(14);
      pdf.setTextColor(167, 139, 250);
      pdf.text("Nearby Hotels", margin, y);
      y += 10;

      hotels.forEach((hotel) => {
        if (y > 270) {
          pdf.addPage();
          pdf.setFillColor(10, 15, 30);
          pdf.rect(0, 0, pageWidth, pdf.internal.pageSize.getHeight(), "F");
          y = 20;
        }
        pdf.setFontSize(11);
        pdf.setTextColor(255, 255, 255);
        pdf.text(`${hotel.name} (${hotel.type})`, margin, y);
        y += 6;
        pdf.setFontSize(10);
        pdf.setTextColor(79, 172, 254);
        pdf.text(`${hotel.price}  |  Rating: ${hotel.rating}`, margin, y);
        y += 8;
      });

      pdf.save(`${formData.destination}-itinerary.pdf`);
    } catch (err) {
      console.error("PDF error:", err);
      alert("PDF generation failed. Try again!");
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(itinerary);
    alert("Itinerary copied to clipboard!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="mt-10 space-y-8"
      ref={printRef}
      style={{ transition: "all 0.3s ease" }}
    >
      {/* Hero Summary Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative rounded-3xl overflow-hidden shadow-2xl p-8"
        style={{ background: "linear-gradient(135deg, #667eea, #764ba2, #f093fb)" }}
      >
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative">
          <h2 className="text-white font-bold text-3xl mb-1">
            🌍 {formData.destination} Trip
          </h2>
          <p className="text-white/70 mb-6 text-sm">
            Your personalized AI travel plan is ready!
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: MapPin, label: "Destination", value: formData.destination },
              { icon: Calendar, label: "Duration", value: `${formData.days} Days` },
              { icon: DollarSign, label: "Budget", value: `₹${formData.budget}` },
              { icon: Users, label: "Travelers", value: formData.travelers },
            ].map((item, i) => (
              <div key={i} className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/30">
                <item.icon className="text-white w-4 h-4 mb-2" />
                <p className="text-white/60 text-xs">{item.label}</p>
                <p className="text-white font-bold text-sm capitalize">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Travel Routes */}
      {fromLocation && (
        <TravelRoutes destination={formData.destination} fromLocation={fromLocation} />
      )}

      {/* Destination Photos */}
      <div>
        <h3 className="font-bold text-xl mb-4 flex items-center gap-2" style={{ color: colors.text }}>
          <Camera className="text-pink-400 w-5 h-5" />
          Destination Gallery
        </h3>
        {photos.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {photos.slice(0, 8).map((url, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="relative h-36 rounded-2xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={url}
                  alt={`${formData.destination} ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  crossOrigin="anonymous"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://picsum.photos/seed/${formData.destination}${i}/600/400`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[1,2,3,4,5,6,7,8].map((i) => (
              <div key={i} className="h-36 rounded-2xl animate-pulse"
                style={{ background: colors.inputBg }} />
            ))}
          </div>
        )}
      </div>

      {/* AI Itinerary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="rounded-3xl overflow-hidden border"
        style={{ background: colors.cardBg, borderColor: colors.border, transition: "all 0.3s ease" }}
      >
        <div className="p-6 border-b"
          style={{ borderColor: colors.border, background: "linear-gradient(90deg, #f093fb15, #667eea15)" }}>
          <h2 className="font-bold text-2xl" style={{ color: colors.text }}>🗓️ Your AI Itinerary</h2>
          <p className="text-sm mt-1" style={{ color: colors.subText }}>Personalized plan crafted just for you</p>
        </div>
        <div className="p-8">
          <ReactMarkdown
            components={{
              h1: ({ children }) => <h1 style={{ color: "#f093fb", fontSize: "1.5rem", fontWeight: "800", marginBottom: "1rem", marginTop: "1.5rem" }}>{children}</h1>,
              h2: ({ children }) => <h2 style={{ color: "#fbbf24", fontSize: "1.3rem", fontWeight: "700", marginBottom: "0.75rem", marginTop: "1.5rem" }}>{children}</h2>,
              h3: ({ children }) => <h3 style={{ color: "#4facfe", fontSize: "1.1rem", fontWeight: "600", marginBottom: "0.5rem", marginTop: "1.25rem" }}>{children}</h3>,
              h4: ({ children }) => <h4 style={{ color: "#43e97b", fontSize: "1rem", fontWeight: "600", marginBottom: "0.5rem", marginTop: "1rem" }}>{children}</h4>,
              p: ({ children }) => <p style={{ color: colors.subText, lineHeight: "1.8", marginBottom: "0.75rem", fontSize: "0.95rem" }}>{children}</p>,
              li: ({ children }) => <li style={{ color: colors.subText, lineHeight: "1.8", marginBottom: "0.4rem", fontSize: "0.95rem", marginLeft: "1.5rem", listStyleType: "disc" }}>{children}</li>,
              strong: ({ children }) => <strong style={{ color: colors.text, fontWeight: "700" }}>{children}</strong>,
              hr: () => <hr style={{ borderColor: colors.border, margin: "1.5rem 0" }} />,
              ul: ({ children }) => <ul style={{ marginBottom: "1rem" }}>{children}</ul>,
              ol: ({ children }) => <ol style={{ marginBottom: "1rem", paddingLeft: "1.5rem", listStyleType: "decimal", color: colors.subText }}>{children}</ol>,
            }}
          >
            {itinerary}
          </ReactMarkdown>
        </div>
      </motion.div>

      {/* Nearby Hotels */}
      <div>
        <h3 className="font-bold text-xl mb-4 flex items-center gap-2" style={{ color: colors.text }}>
          <Hotel className="text-purple-400 w-5 h-5" />
          Nearby Hotels
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {hotels.map((hotel, i) => (
            <motion.a
              key={i}
              href={hotel.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl p-5 border cursor-pointer block"
              style={{ background: colors.cardBg, borderColor: colors.border, transition: "all 0.3s ease" }}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-bold text-base" style={{ color: colors.text }}>{hotel.name}</h4>
                  <span className="text-xs px-2 py-1 rounded-full mt-1 inline-block"
                    style={{ background: "#a855f720", color: "#a855f7" }}>
                    {hotel.type}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4" style={{ color: "#fbbf24", fill: "#fbbf24" }} />
                  <span className="font-semibold text-sm" style={{ color: colors.text }}>{hotel.rating}</span>
                  <ExternalLink className="w-3 h-3 ml-1" style={{ color: "#94a3b8" }} />
                </div>
              </div>
              <p className="font-bold text-lg" style={{ color: "#4facfe" }}>{hotel.price}</p>
              <p className="text-xs mt-2" style={{ color: "#94a3b8" }}>🔗 Click to view on Google Maps</p>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 pb-8 flex-wrap">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleShare}
          className="flex items-center gap-2 px-6 py-3 rounded-xl border font-medium"
          style={{ background: colors.inputBg, borderColor: colors.border, color: colors.text }}
        >
          <Share2 className="w-4 h-4" />
          Copy Itinerary
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleDownloadPDF}
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white"
          style={{ background: "linear-gradient(135deg, #f093fb, #f5576c)" }}
        >
          <Download className="w-4 h-4" />
          Download PDF
        </motion.button>
      </div>
    </motion.div>
  );
}