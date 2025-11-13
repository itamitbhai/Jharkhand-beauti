import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import HeroImg from "../../assets/HeroImg.png";
import Video from "../../assets/eco.mp4";
import Dassam from "../../assets/dassam.jpg"

export default function Home() {
  return (
    <>
      <section
        className="relative h-screen flex items-center justify-center text-white bg-cover bg-center"
        style={{ backgroundImage: `url(${HeroImg})` }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-6"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold drop-shadow-lg">
            Explore Jharkhand
          </h1>
          <p className="mt-4 text-lg md:text-2xl">
            Discover hidden gems & unforgettable adventures
          </p>
          <Link
            to="/destinations"
            className="mt-6 inline-block px-6 py-3 bg-yellow-500 text-black font-semibold rounded-full shadow-lg hover:bg-yellow-400 transition"
          >
            Start Exploring
          </Link>
        </motion.div>
      </section>


     {/* video section */}
      <section className="relative w-full h-[500px] overflow-hidden">
        <video
          src={Video}
          autoPlay
          loop
          muted
          className="w-full h-full object-cover"
        ></video>
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
            Feel the Adventure
          </h2>
        </div>
      </section>

<section
  className="py-20 relative text-center overflow-hidden bg-fixed bg-cover bg-center"
  style={{
    backgroundImage: "url('')",
  }}
>
  <div className="absolute inset-0 bg-black/50 backdrop-brightness-75"></div>

  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 0.2, scale: [1, 1.2, 1] }}
    transition={{ duration: 6, repeat: Infinity, repeatType: "mirror" }}
    className="absolute -top-10 -left-10 w-40 h-40 bg-amber-300 rounded-full blur-3xl"
  />
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 0.15, scale: [1, 1.3, 1] }}
    transition={{ duration: 8, repeat: Infinity, repeatType: "mirror" }}
    className="absolute -bottom-10 -right-10 w-52 h-52 bg-emerald-300 rounded-full blur-3xl"
  />

  <div className="relative z-10 container mx-auto px-6">


    <motion.h2
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="text-5xl font-extrabold text-white drop-shadow-lg"
    >
      About Us
    </motion.h2>

    <motion.p
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.3 }}
      className="mt-8 max-w-3xl mx-auto text-lg text-gray-100 leading-relaxed"
    >
      We bring you closer to Jharkhand’s natural wonders —{" "}
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="text-amber-400 font-semibold"
      >
        majestic waterfalls
      </motion.span>
      , ancient temples, and serene landscapes. Travel with us for{" "}
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="text-emerald-300 font-semibold"
      >
        authentic experiences
      </motion.span>{" "}
      and unforgettable memories.
    </motion.p>
  </div>
</section>


      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900">
            Top Destinations
          </h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Dassam Falls", img: Dassam },
              { name: "Betla National Park", img: "https://site.outlookindia.com/traveller/wp-content/uploads/2017/06/jharkhand1_Betla-NP_FI.jpg" },
              { name: "Parasnath Hill", img: "https://www.studyiq.com/articles/wp-content/uploads/2025/05/19173720/Parasnath-Hill.png" },
            ].map((place, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
              >
                <img
                  src={place.img}
                  alt={place.name}
                  className="w-full h-56 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800">
                    {place.name}
                  </h3>
                  <p className="mt-2 text-gray-600">
                    Experience the beauty of {place.name}.
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-900">What Travelers Say</h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Amit", feedback: "Best trip of my life!" },
            { name: "Priya", feedback: "Loved every moment, highly recommend!" },
            { name: "Rahul", feedback: "Affordable packages & great memories." },
          ].map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-white shadow-md rounded-2xl"
            >
              <p className="text-gray-600 italic">“{t.feedback}”</p>
              <h4 className="mt-4 font-semibold text-gray-900">{t.name}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      
    </>
  );
}
