import React from "react";
// import { motion } from "framer-motion";

export default function BokaroTourism() {
  const places = [
    {
      name: "Bokaro Steel Plant",
      desc: "One of India's largest steel plants, symbolizing industrial strength and modern engineering.",
      img: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Bokaro_Steel_Plant.jpg",
    },
    {
      name: "City Park",
      desc: "A serene park with lakes, boating, and scenic views — perfect for families and evening walks.",
      img: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Bokaro_City_Park.jpg",
    },
    {
      name: "Jawaharlal Nehru Biological Park",
      desc: "A major zoo housing various wildlife species, a lake, and lush greenery.",
      img: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Jawahar_Nehru_Biological_Park.jpg",
    },
    {
      name: "Tenughat Dam",
      desc: "A massive dam on the Damodar River — ideal for scenic drives and photography.",
      img: "https://upload.wikimedia.org/wikipedia/commons/5/54/Tenughat_Dam.jpg",
    },
  ];

  return (
    <div className="bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center bg-cover bg-center" 
        style={{ backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/8/8a/Bokaro_Steel_Plant.jpg')" }}>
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
      <section className="py-16 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-semibold mb-4">Welcome to Bokaro</h2>
        <p className="max-w-3xl mx-auto text-gray-600">
          Bokaro, located in the heart of Jharkhand, is known for its rich industrial heritage,
          serene lakes, and peaceful lifestyle. From the majestic Bokaro Steel Plant to the scenic
          Tenughat Dam, this city beautifully blends progress with nature.
        </p>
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
              transition={{ duration: 0.6 }}
              className="bg-gray-100 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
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

      {/* Contact Section */}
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
