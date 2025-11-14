import React from "react";
import { useEffect } from "react";
import gsap from "gsap";


import { motion } from "framer-motion";
import Nehru from "../../assets/nehru.jpg"
import Tenughat from "../../assets/tenughat.jpg"
import Park from "../../assets/City-park.jpg"
import Plant from "../../assets/Bokaro.jpg"
import Background from "../../assets/Bokaro-Background.jpg"
import vasno from "../../assets/vasno.jpg"
import garag from "../../assets/garag.jpg"
import Ayapa from "../../assets/Ayapa.jpg"

export default function BokaroTourism() {
    useEffect(() => {
    gsap.fromTo(
      "#aboutSection",
      { y: 70, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.4, ease: "power3.out" }
    );
  }, []);

  const places = [
    {
      name: "Bokaro Steel Plant",
      desc: "One of India's largest steel plants, symbolizing industrial strength and modern engineering.",
      img: Plant ,
    },
    {
      name: "City Park",
      desc: "A serene park with lakes, boating, and scenic views — perfect for families and evening walks.",
      img: Park,
    },
    {
      name: "Jawaharlal Nehru Biological Park",
      desc: "A major zoo housing various wildlife species, a lake, and lush greenery.",
      img:Nehru,
    },
    {
      name: "Tenughat Dam",
      desc: "A massive dam on the Damodar River — ideal for scenic drives and photography.",
      img: Tenughat,
    },
    {
      name: "Ayyappa Temple",
       desc: "A beautiful South-Indian style temple known for its peaceful atmosphere and divine architecture.",
       img: Ayapa,  
    },
    {
      name: "Garg Dam",
       desc: "A scenic water reservoir surrounded by hills—popular for sunset views and relaxing nature vibes.",
       img: garag, 
    },
    {
       name: "Maa Vaishno Devi Temple (Sector 5)",
       desc: "A famous religious temple known for its long stairs, peaceful ambience, and beautiful evening aarti.",
       img: vasno, 
    },

  ];

  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Hero Section */}


      <section className="relative h-[80vh] flex items-center justify-center bg-cover bg-center" 
        style={{ backgroundImage: `url(${Background})` }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <motion.div 
          initial={{ opacity: 0, y: 50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }}
          className="relative text-center text-white z-10 px-4"
        >
          <h1 className="text-5xl font-bold mb-4">Explore Bokaro</h1>
          <p className="text-lg max-w-xl mx-auto">
            The Steel City of Jharkhand — where industry meets natural beauty.
          </p>
        </motion.div>
      </section>

        {/* About Section */}
         <section id="about" className="py-20 px-6 md:px-28 bg-gradient-to-b from-white to-blue-50">
            <div className="max-w-4xl mx-auto text-center opacity-0" id="aboutSection">

              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
                Welcome to <span className="text-blue-600">Bokaro</span>
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed">
                Bokaro, located in the heart of Jharkhand, is known for its rich industrial heritage,
                serene lakes, and peaceful lifestyle. From the majestic 
                 <span className="text-blue-600 font-semibold"> Bokaro Steel Plant</span>  
                  to the scenic <span className="text-blue-600 font-semibold">Tenughat Dam</span>, 
                  this city beautifully blends progress with nature.
              </p>

           </div>
      </section>
      


      {/* Places Section */}
      <section className="py-10 px-6 md:px-16 bg-white">
        <h2 className="text-3xl font-semibold text-center mb-10">Top Attractions</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {places.map((place, index) => (
          <motion.div
  key={index}
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
  whileHover={{
    scale: 1.05,
    rotateX: 10,
    rotateY: 10,
     boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
         }}
         className="bg-gray-100 rounded-2xl shadow-lg overflow-hidden 
             transition-all duration-300 cursor-pointer"
          style={{
            transformStyle: "preserve-3d",
             }}
>
            <img src={place.img} alt={place.name} className="w-full h-52 object-cover" />
           <div className="p-5">
              <h3 className="text-xl font-semibold mb-2">{place.name}</h3>
              <p className="text-gray-600 text-sm">{place.desc}</p>
            </div>
        </motion.div>

          ))}
        </div>
      </section>

      <section className="py-16 px-6 md:px-20 bg-blue-50 text-center">
        <h2 className="text-3xl font-semibold mb-4">Plan Your Visit</h2>
        <p className="max-w-xl mx-auto text-gray-700 mb-8">
          For travel information, accommodation, and bookings, connect with Bokaro Tourism Office.
        </p>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
          Contact Tourism Office
        </button>
      </section>

    
    </div>
  );
}
