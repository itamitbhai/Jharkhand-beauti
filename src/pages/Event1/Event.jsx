// src/components/Events.jsx
import React, { useState } from "react";
import { CalendarDays, MapPin, Users, Clock, Tag } from "lucide-react";
import { motion } from "framer-motion";

const events = [
  {
    title: "Karma Festival",
    date: "12 Sept 2025",
    time: "7:00 PM - 11:00 PM",
    location: "Ranchi, Jharkhand",
    category: "Festival",
    description:
      "Experience the traditional Karma dance, music, and tribal rituals under the moonlight.",
    attendees: "500+",
    image: "https://source.unsplash.com/600x400/?festival,india",
  },
  {
    title: "Village Craft Fair",
    date: "5 Oct 2025",
    time: "10:00 AM - 6:00 PM",
    location: "Giridih, Jharkhand",
    category: "Art & Craft",
    description:
      "Handmade bamboo crafts, pottery workshops, and local art exhibitions.",
    attendees: "300+",
    image: "https://source.unsplash.com/600x400/?handicraft,market",
  },
  {
    title: "Organic Food & Mahua Festival",
    date: "20 Nov 2025",
    time: "12:00 PM - 9:00 PM",
    location: "Dumka, Jharkhand",
    category: "Food & Culture",
    description:
      "Taste Jharkhand’s organic flavors – dhuska, pittha, and mahua-based specials.",
    attendees: "700+",
    image: "https://source.unsplash.com/600x400/?food,festival",
  },
];

export default function Events() {
  const [search, setSearch] = useState("");

  const filteredEvents = events.filter((event) =>
    event.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="bg-gradient-to-br from-amber-50 via-white to-amber-100 py-20 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h2 className="text-5xl font-extrabold text-center text-amber-700 mb-6 tracking-tight">
          ✨ Upcoming Events
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto text-lg">
          Discover cultural festivals, village fairs, food feasts, and community
          gatherings across Jharkhand.
        </p>

        {/* Search Bar */}
        <div className="flex justify-center mb-10">
          <input
            type="text"
            placeholder="🔍 Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-1/2 px-5 py-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-amber-500 shadow-sm"
          />
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-white shadow-xl rounded-2xl overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition duration-300"
            >
              {/* Image with Hover Effect */}
              <div className="relative group">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute top-3 left-3 bg-amber-600 text-white px-3 py-1 rounded-lg text-sm font-semibold shadow-md">
                  {event.date}
                </span>
                <span className="absolute top-3 right-3 bg-green-600 text-white px-3 py-1 rounded-lg text-sm font-semibold shadow-md flex items-center gap-1">
                  <Tag className="w-4 h-4" /> {event.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {event.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {event.description}
                </p>

                <div className="space-y-2 text-sm text-gray-700 mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-600" /> {event.time}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-600" />{" "}
                    {event.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-green-600" />{" "}
                    {event.attendees} attending
                  </div>
                </div>

                {/* CTA */}
                <button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 px-6 rounded-xl font-semibold shadow-md transition">
                  View Details / Register
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
