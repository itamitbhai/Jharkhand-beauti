// src/Components/DamsAndLakesPage/DamsAndLakesPage.jsx
import React from "react";

import PatratuDam from "../../assets/patratu.jpg";
import TeliyaDam from "../../assets/Teliya.jpg";
import HundruFall from "../../assets/hundru.jpg";
import UdhwaLake from "../../assets/UdhwaLake.jpg";
import Maithon from "../../assets/maithondam.jpg";
import konar from "../../assets/konar.jpg";
import Massanjore from "../../assets/MassanjoreDam.jpg";
import panchat from "../../assets/panchat.jpg";
import Dimna from "../../assets/dimna-lake.jpg";
import Birinda from "../../assets/Birinda.jpg";

const waterBodies = [
  {
    name: "Patratu Dam",
    image: PatratuDam,
    location: "Ranchi, Jharkhand",
    description: "A beautiful dam surrounded by lush greenery and hills, ideal for picnics."
  },
  {
    name: "Birinda Fall",
    image: Birinda,
    location: "Koderma, Jharkhand",
    description: "The waterfall drops from a height of about 40 ,It's renowned for its clear water, serene surroundings, and excellent trekking spots."
  },
  {
    name: "Udhwa Lake",
    image: UdhwaLake,
    location: "Sahibganj, Jharkhand",
    description: "Famous for bird sanctuary and serene environment."
  },
  {
    name: "Telaiya Dam",
    image: TeliyaDam,
    location: "Koderma, Jharkhand",
    description: "Popular for boating and weekend trips."
  },
  {
    name: "Hundru Fall",
    image: HundruFall,
    location: "Ranchi, Jharkhand",
    description: "Perfect spot for sunset views and photography."
  },
  {
    name: "Maithon Dam",
    image: Maithon,
    location: "Dhanbad, Jharkhand",
    description: "Perfect spot for sunset views and photography."
  },
  {
    name: "Konar Dam",
    image: konar,
    location: "Hazaribagh, Jharkhand",
    description: "Konar Dam embraces rolling hills, where flowing waters and tranquil landscapes inspire peace and natural wonder."
  },
  {
    name: "Massanjore Dam",
    image: Massanjore,
    location: "Dumka, Jharkhand",
    description: "Massanjore Dam flows with timeless beauty, where mighty waters embrace nature’s harmony and human resilience."
  },
  {
    name: "Dimna Lake",
    image: Dimna,
    location: "Jamshedpur, Jharkhand",
    description: "Dimna Lake whispers peace, where mountains reflect, waters shine, and hearts find endless serenity."
  },
  {
    name: "Panchet Dam",
    image: panchat,
    location: "Dhanbad, Jharkhand",
    description: "Panchet Dam mirrors the horizon, where calm waters meet hills, creating peace, strength, and timeless beauty."
  }
];

export default function Dams() {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* === Hero Section === */}
      <div className="overflow-hidden">
        <div className="relative w-full bg-green-50 overflow-hidden">
          <div className="flex">
            <div
              className="relative h-96 w-2/5 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&auto=format&fit=crop&q=60')`,
              }}
            >
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-5xl font-bold text-white">Dams and Lakes</h1>
                  <p className="text-xl text-gray-200">Explore Nature, with water</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col w-1/5">
              <img
                src="https://images.unsplash.com/photo-1533757879476-8f4a3cb1ae4b?w=700&auto=format&fit=crop&q=60"
                alt="Eco Lake"
                className="h-48 object-cover w-full"
              />
              <img
                src="https://media.istockphoto.com/id/481721896/photo/great-egret-and-lotus-flower.webp?a=1&b=1&s=612x612&w=0&k=20&c=HjS_bJhdl7TcwY-26_Y1gqwtYaMF6KB1j0ODRLIK5-g="
                alt="Mountains"
                className="h-48 object-cover w-full"
              />
            </div>

            <div className="relative h-96 w-2/5 bg-green-50 flex items-center justify-center gap-6">
              <img
                src="https://media.istockphoto.com/id/1198410701/photo/boat-ride-at-wayanad-pookode-lake.webp?a=1&b=1&s=612x612&w=0&k=20&c=AJuz_6rz1wRR3hfl4ujNbig4xeYO6FueUEIGCJRGNUA="
                alt="Eco Park"
                className="h-60 w-44 object-cover transform rotate-3 shadow-lg border-4 border-white"
              />
              <img
                src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&auto=format&fit=crop&q=60"
                alt="Nature Trail"
                className="h-60 w-44 object-cover transform -rotate-3 shadow-lg border-4 border-white"
              />
            </div>

            <div className="flex flex-col w-1/5">
              <img
                src="https://content3.jdmagicbox.com/v2/comp/jhumritelaiya/w8/9999p6534.6534.220418213208.t8w8/catalogue/brindaha-water-fall-jhumari-telaiya-bazar-jhumritelaiya-tourist-attraction-rc6uzqi9bm.jpg"
                alt="Fall"
                className="h-48 object-cover w-full"
              />
              <img
                src="https://static.india.com/wp-content/uploads/2024/11/Hundru-Falls-1.jpg?h=800&impolicy=Medium_Widthonly&w=400"
                alt="Eco Village"
                className="h-48 object-cover w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* === Explore Section === */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-blue-900">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 animate-pulse-slow"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-blue-900/50 to-black/70"></div>

        <div className="absolute top-10 left-10 w-24 h-24 bg-blue-400/30 rounded-full blur-3xl animate-bounce-slow"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-cyan-400/20 rounded-full blur-2xl animate-float"></div>

        <div
          className="relative z-10 max-w-3xl text-center px-6"
          data-aos="zoom-in"
          data-aos-duration="1200"
        >
          <h1 className="text-5xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-200 to-blue-500 drop-shadow-2xl animate-text-glow">
            Explore Dams & Lakes
          </h1>
          <p className="mt-6 text-xl lg:text-2xl text-gray-200 leading-relaxed">
            💧 Discover the serene beauty of Jharkhand’s dams & lakes – perfect for
            nature lovers, photographers & travelers.
          </p>

          <div className="mt-8 flex justify-center gap-6">
            <a
              href="#explore"
              className="px-8 py-3 bg-yellow-300 hover:bg-blue-400 text-white font-semibold rounded-full shadow-lg hover:shadow-cyan-400/50 transition transform hover:scale-105"
            >
              Explore Now
            </a>
            <a
              href="#gallery"
              className="px-8 py-3 bg-white/20 backdrop-blur-md border border-cyan-300 text-red-700 font-semibold rounded-full shadow-md hover:bg-white/30 transition transform hover:scale-105"
            >
              View Gallery 🏞️
            </a>
          </div>
        </div>
      </section>
{/* 

      {/* === Dams & Lakes Cards === */}
      <section id="water-bodies" className="py-16 px-6 lg:px-20 bg-blue-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-blue-800 mb-10 text-center">Dams & Lakes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
            {waterBodies.map((body, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300"
              >
                <img
                  src={body.image}
                  alt={body.name}
                  className="w-full h-60 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-blue-800 mb-2">{body.name}</h3>
                  <p className="text-gray-600 mb-2">{body.location}</p>
                  <p className="text-gray-700">{body.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
