import React from 'react'
import { Link } from 'react-router-dom';
import { motion } from "framer-motion";
import Image from "../../assets/Birinda.jpg"


export default function About() {

      const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

    return (
     <div className="bg-white">
      {/* ==== Hero Section ==== */}
      <section
        className="relative bg-cover bg-center h-[80vh]"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-6xl font-bold"
          >
            Discover Your Next Adventure
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-4 text-lg md:text-xl max-w-2xl"
          >
            Travel the world, explore new cultures, and create unforgettable memories.
          </motion.p>
        </div>
      </section>

    <motion.section
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}
  className="py-20 px-6 container mx-auto flex flex-col lg:flex-row items-center gap-16 bg-gradient-to-r from-amber-50 via-white to-emerald-50 rounded-3xl shadow-xl"
>
  <motion.div
    initial={{ opacity: 0, x: -80 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className="w-full lg:w-1/2"
  >
    <motion.img
      src={Image}
      alt="About Us"
      whileHover={{ scale: 1.05, rotate: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 10 }}
      className="rounded-2xl shadow-2xl border-4 border-white"
    />
  </motion.div>

  <motion.div
    initial={{ opacity: 0, x: 80 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
    className="w-full lg:w-1/2 text-center lg:text-left"
  >
    <h2 className="text-5xl font-extrabold text-gray-900 drop-shadow-sm">
      About Us
    </h2>
    <p className="mt-6 text-lg text-gray-700 leading-relaxed">
      At{" "}
      <span className="font-semibold text-emerald-600">GlobeTrek</span>, we
      believe travel is not just about{" "}
      <span className="text-amber-600 font-medium">places</span>, it’s about{" "}
      <span className="text-rose-600 font-medium">experiences</span> that
      inspire and stay with you forever. Discover culture, adventure, and
      unforgettable memories with us.
    </p>
  </motion.div>
</motion.section>


      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="py-16 bg-gray-100"
      >
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900">Popular Destinations</h2>
          <p className="mt-4 text-gray-600 text-lg">Choose from our top picks loved by travelers</p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-gray-900">
            {[
              { name: "Deoghar", img: "https://behindeverytemple.org/wp-content/uploads/2020/09/Deoghar-Baidyanath-Temple.jpeg" },
              { name: "Palamu", img: "https://latehartourism.com/wp-content/uploads/2018/10/maim-59-1024x680.jpg" },
              { name: "Koderma", img: "https://assets.telegraphindia.com/telegraph/2021/Feb/1614002241_telaiya-dam.jpg" },
            ].map((dest, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition"
              >
                <img src={dest.img} alt={dest.name} className="w-full h-64 object-cover" />
                <h3 className="text-2xl font-semibold mt-4">{dest.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

     <motion.section
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, amount: 0.2 }}
  className="py-16 container mx-auto px-6 text-center bg-gray-500"
>
  <h2 className="text-4xl font-bold text-gray-900">
    What Our Travelers Say
  </h2>

  <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
    {[
      {
        name: "Amit",
        feedback: "Best trip of my life!",
        img: "https://randomuser.me/api/portraits/men/32.jpg",
      },
      {
        name: "Priya",
        feedback: "Loved every moment, highly recommend!",
        img: "https://randomuser.me/api/portraits/women/45.jpg",
      },
      {
        name: "Rahul",
        feedback: "Affordable packages & great memories.",
        img: "https://randomuser.me/api/portraits/men/67.jpg",
      },
    ].map((t, i) => (
      <motion.div
        key={i}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        whileHover={{
          scale: 1.07,
          rotate: [0, -2, 2, -2, 2, 0], // Crazy wiggle
          boxShadow: "0px 15px 40px rgba(0,0,0,0.25)",
        }}
        transition={{ type: "spring", stiffness: 200, damping: 10 }}
        className="p-6 bg-white shadow-md rounded-2xl flex flex-col items-center 
                   relative overflow-hidden group transform-gpu cursor-pointer"
      >
        {/* Gradient Hover Background */}
        <div className="absolute inset-0 bg-gray-400 bg-gradient-to-tr from-amber-200 via-pink-200 to-emerald-200 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

        {/* Traveler Image */}
        <img
          src={t.img}
          alt={t.name}
          className="w-20 h-20 rounded-full object-cover mb-4 border-4 border-white shadow-md relative z-10"
        />

        {/* Feedback */}
        <p className="text-gray-700 italic relative z-10">“{t.feedback}”</p>
        <h4 className="mt-4 font-semibold text-gray-900 relative z-10">
          {t.name}
        </h4>
      </motion.div>
    ))}
  </div>
</motion.section>



      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="py-16 bg-orange-600 text-center text-white"
      >
        <h2 className="text-4xl font-bold">Ready for your next adventure?</h2>
        <p className="mt-4 text-lg">Book your dream trip today with GlobeTrek</p>
      </motion.section>
    </div>

    );
}