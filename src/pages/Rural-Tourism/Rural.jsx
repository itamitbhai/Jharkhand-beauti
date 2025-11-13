
import React from "react";
import { motion } from "framer-motion";
import Agri from "../../assets/Agri.jpg";
import Craft from "../../assets/Craft.jpg";
import Local from "../../assets/Local.jpg";
import Tree from "../../assets/Tree.jpg";
import RuralImage from "../../assets/Rural.jpg"; 

import {
  Leaf,
  HandHeart,
  Trees,
  UtensilsCrossed,
} from "lucide-react";

export default function RuralTourism() {
  const ruralExperiences = [
    {
      title: "Agri Trails",
      desc: "Walk through paddy fields, lac orchards, and learn seasonal farming practices.",
      icon: Leaf,
      img: Agri,
    },
    {
      title: "Craft Workshops",
      desc: "Try Sohrai/Khovar painting, dokra metal casting, or bamboo weaving with artisans.",
      icon: HandHeart,
      img: Craft,
    },
    {
      title: "Local Cuisine",
      desc: "Taste dhuska, pittha, and mahua-based specials cooked in village kitchens.",
      icon: UtensilsCrossed,
      img: Local,
    },
    {
      title: "Eco Walks",
      desc: "Short hikes along streams, sal forests, and birding spots with community guides.",
      icon: Trees,
      img: Tree,
    },
  ];

  return (
    <div className="bg-white text-gray-800">
      {/* ==== Section 1: Hero ==== */}
      <section className="relative h-[100vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://media.istockphoto.com/id/1317323734/photo/indian-rural-landscape.webp?b=1&s=612x612&w=0&k=20&c=MPb0okHfqqRZmDKQhx7qqAI2c0rxrfn62O0AipMg8_s=')",
          }}
        ></div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-green-900/60 to-black/90 mix-blend-multiply"></div>

        <div className="absolute inset-6 border-4 border-green-600/70 rounded-[2rem] shadow-[0_0_40px_rgba(120,200,120,0.5)]"></div>

        <div className="relative z-10 max-w-5xl text-center px-6">
          <h1 className="text-6xl lg:text-7xl font-serif font-extrabold text-green-200 drop-shadow-[0_5px_25px_rgba(150,255,150,0.8)] animate-pulse">
            Rural Tourism
          </h1>
          <p className="mt-8 text-lg lg:text-2xl text-green-100/90 leading-relaxed font-light italic">
            “Reconnect with nature, culture, and traditions in the villages of
            Jharkhand.”
          </p>

          <div className="mt-10 flex justify-center gap-6">
            <a
              href="#explore"
              className="px-8 py-3 bg-gradient-to-r from-green-700 via-green-600 to-amber-600 
               hover:from-amber-600 hover:to-green-700 text-white font-semibold 
               rounded-full shadow-lg shadow-green-400/40 
               transition-all duration-300 transform hover:scale-110 hover:shadow-xl"
            >
              🌿 Explore Now
            </a>

            <a
              href="#learn-more"
              className="px-8 py-3 bg-white/10 backdrop-blur-md border-2 border-green-400 
               text-green-200 font-semibold rounded-full shadow-md 
               transition-all duration-300 transform hover:scale-110 
               hover:shadow-lg hover:border-green-300 hover:text-green-100"
            >
              📖 Learn More
            </a>
          </div>
        </div>
      </section>

      {/* ==== Section 2: About Rural Tourism (Image + Text) ==== */}
      <section className="py-20 px-6 lg:px-20 bg-green-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="w-full h-[350px] lg:h-[400px] overflow-hidden rounded-2xl shadow-lg">
            <img
              src={RuralImage}
              alt="Rural Jharkhand Landscape"
              className="w-full h-full object-cover rounded-2xl transition-transform duration-700 hover:scale-105"
            />
          </div>

          <div className="relative bg-gradient-to-br from-green-100 via-green-200 to-amber-100 p-10 rounded-3xl shadow-xl border border-green-300 hover:shadow-2xl hover:scale-[1.02] transition-all duration-500">
            <div className="absolute -top-8 left-8 w-16 h-16 bg-green-600 text-white flex items-center justify-center text-3xl rounded-full shadow-lg">
              <Leaf />
            </div>

            <h2 className="text-4xl font-extrabold text-green-700 mb-4">
              Why Rural Tourism?
            </h2>

            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              <span className="font-semibold text-green-800">Rural Tourism</span> offers a
              glimpse into Jharkhand’s rich cultural traditions and tribal
              heritage. Explore nature’s beauty while learning about the diverse
              lifestyle, art, and customs of its people.
            </p>

            <ul className="space-y-3 text-left text-gray-800 font-medium">
              <li className="flex items-center gap-3">✅ Experience rural life closely</li>
              <li className="flex items-center gap-3">✅ Learn about art, culture, and traditions</li>
              <li className="flex items-center gap-3">✅ Support local communities</li>
            </ul>

            <button className="mt-8 px-6 py-3 bg-green-600 text-white rounded-xl shadow-md hover:bg-green-700 transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      <section id="explore" className="py-16 px-6 lg:px-20 bg-white relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-green-700 mb-12">
            Rural Experiences
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ruralExperiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2 overflow-hidden"
              >
                <img
                  src={exp.img}
                  alt={exp.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <exp.icon className="w-8 h-8 text-green-600 mb-3" />
                  <h3 className="text-xl font-bold text-green-700">{exp.title}</h3>
                  <p className="mt-3 text-gray-600">{exp.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-20 bg-green-100 text-center">
        <h2 className="text-4xl font-bold text-green-800">
          Ready to Explore Jharkhand’s Villages?
        </h2>
        <p className="mt-6 text-lg text-gray-700 max-w-2xl mx-auto">
          Immerse yourself in local culture, enjoy homemade meals, and walk
          through beautiful landscapes while supporting sustainable tourism.
        </p>
        <div className="mt-8">
          <a
            href="#book"
            className="px-8 py-4 bg-green-600 text-white font-semibold rounded-full shadow-lg hover:bg-green-700 transition transform hover:scale-105"
          >
            Book Your Journey 🌍
          </a>
        </div>
      </section>
    </div>
  );
}
