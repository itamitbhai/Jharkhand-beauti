// src/components/Tours.jsx
import React from "react";
import { MapPin, Clock, Tag, IndianRupee } from "lucide-react";
import { motion } from "framer-motion";

const packages = [
  {
    title: "Rural Village Experience",
    price: "₹4,999",
    duration: "3 Days / 2 Nights",
    location: "Netarhat, Jharkhand",
    category: "Village Stay",
    description:
      "Live with local families, enjoy traditional meals, and experience folk music & dance.",
    image: "https://source.unsplash.com/600x400/?village,india",
  },
  {
    title: "Wildlife & Eco Tour",
    price: "₹7,499",
    duration: "4 Days / 3 Nights",
    location: "Betla National Park",
    category: "Adventure",
    description:
      "Safari in Betla forest, bird watching, and eco-stay in tree houses.",
    image: "https://source.unsplash.com/600x400/?forest,safari",
  },
  {
    title: "Cultural Festival Tour",
    price: "₹5,999",
    duration: "2 Days / 1 Night",
    location: "Ranchi, Jharkhand",
    category: "Culture",
    description:
      "Witness tribal festivals, craft workshops, and local handicraft shopping.",
    image: "https://source.unsplash.com/600x400/?festival,tribal",
  },
  {
    title: "Adventure Trekking Package",
    price: "₹8,499",
    duration: "5 Days / 4 Nights",
    location: "Parasnath Hills",
    category: "Trekking",
    description:
      "Guided trekking, camping under the stars, and exploring hidden waterfalls.",
    image: "https://source.unsplash.com/600x400/?trekking,mountains",
  },
];

export default function Tours() {
  return (
    <section className="bg-gradient-to-r from-amber-50 via-white to-amber-100 py-20 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h2 className="text-5xl font-extrabold text-center text-amber-700 mb-6 tracking-tight">
          🏕️ Tours & Packages
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto text-lg">
          Explore customized Jharkhand experiences – from rural village stays to
          thrilling wildlife safaris.
        </p>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {packages.map((pkg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition duration-300"
            >
              {/* Image */}
              <div className="relative group">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute top-3 left-3 bg-amber-600 text-white px-3 py-1 rounded-lg text-sm font-semibold shadow-md flex items-center gap-1">
                  <Tag className="w-4 h-4" /> {pkg.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {pkg.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{pkg.description}</p>

                <div className="space-y-2 text-sm text-gray-700 mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-600" /> {pkg.duration}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-600" /> {pkg.location}
                  </div>
                  <div className="flex items-center gap-2 font-bold text-lg text-green-700">
                    <IndianRupee className="w-5 h-5 text-green-600" />{" "}
                    {pkg.price}
                  </div>
                </div>

                {/* CTA */}
                <button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 px-6 rounded-xl font-semibold shadow-md transition">
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
