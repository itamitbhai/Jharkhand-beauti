
import React from "react";
import { motion } from "framer-motion";

// 🖼️ Import your image
import Image from "../../assets/Rajrappa.jpg";

export default function HeritageTourism() {
  const heritageSites = [
    {
      title: "Rajrappa Temples",
      desc: "Discover centuries-old temples rich in art, culture, and divine architecture.",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Chhinnamastika_Temple_Rajrappa.jpg/1200px-Chhinnamastika_Temple_Rajrappa.jpg",
    },
    {
      title: "Palamu Forts",
      desc: "Walk through majestic forts that narrate tales of bravery and legacy.",
      img: "https://assets.telegraphindia.com/telegraph/2022/Mar/1648217231_2.jpg",
    },
    {
      title: "Baba Dham",
      desc: "Experience vibrant festivals that celebrate traditions and local heritage.",
      img: "https://upload.wikimedia.org/wikipedia/commons/9/90/Baba_Baidyanath_Jyotirlinga_Temple.jpg",
    },
    {
      title: "Jagarnath Temple",
      desc: "The Jagannath Temple in Ranchi, a prominent 17th-century Hindu temple dedicated to Lord Jagannath.",
      img: "https://upload.wikimedia.org/wikipedia/commons/9/9b/17th_century_Jagannath_temple_Ranchi_Jharkhand_-_6.jpg",
    },
    {
      title: "Thakur Ani Nath Shahdeo Palace",
      desc: "Associated with both Buddhism and Hinduism.",
      img: "https://www.pilgrimaide.com/image/cache/catalog/Blogs/Jagannath%20Mandir%20Ranchi-335x200w.jpg",
    },
    {
      title: "Harihar Dham",
      desc: "Houses the world’s largest Shiva Linga (65 ft).",
      img: "https://cdn.tripuntold.com/media/photos/location/2019/01/12/3968a9b0-2932-4d82-9d6d-6778029ed04a.jpg",
    },
    {
      title: "Maluti Temples",
      desc: "Cluster of over 100 terracotta temples (some preserved, many ruins), built by the Baj Basanta dynasty, known as the Mini Khajuraho of Jharkhand.",
      img: "https://static.toiimg.com/img/104129885/Master.jpg",
    },
    {
      title: "Navratangarh Fort",
      desc: "Once the capital of the Nagvanshi kings. The fort and palace ruins showcase medieval architecture.",
      img: "https://www.asiranchicircle.in/Attractions-Of-ASI/Navratangarh/21.jpg",
    },
  ];

  return (
    <div className="bg-white text-gray-800">
      {/* 🏯 Hero Section */}
      <section className="relative h-[100vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://media.istockphoto.com/id/1328871947/photo/hills.webp?a=1&b=1&s=612x612&w=0&k=20&c=PxGgjjsEtWJinBrtj43UiDOyu9dLAG3ZkwQQ3PkwehY=')",
          }}
        ></div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-amber-900/60 to-black/90 mix-blend-multiply"></div>
        <div className="absolute inset-6 border-4 border-amber-600/70 rounded-[2rem] shadow-[0_0_40px_rgba(255,200,120,0.5)]"></div>

        <div className="relative z-10 max-w-5xl text-center px-6">
          <h1 className="text-6xl lg:text-7xl font-serif font-extrabold text-amber-200 drop-shadow-[0_5px_25px_rgba(255,200,150,0.8)] animate-pulse">
            Heritage Tourism
          </h1>
          <p className="mt-8 text-lg lg:text-2xl text-amber-100/90 leading-relaxed font-light italic">
            “Discover timeless monuments, royal legacies, and cultural stories
            that shaped civilizations.”
          </p>

          <div className="mt-10 flex justify-center gap-6">
            <a
              href="#explore"
              className="px-8 py-3 bg-gradient-to-r from-red-700 via-red-600 to-amber-600 
              hover:from-amber-600 hover:to-red-700 text-white font-semibold 
              rounded-full shadow-lg shadow-red-400/40 
              transition-all duration-300 transform hover:scale-110 hover:shadow-xl"
            >
              🚀 Explore Now
            </a>

            <a
              href="#learn-more"
              className="px-8 py-3 bg-white/10 backdrop-blur-md border-2 border-amber-400 
              text-amber-200 font-semibold rounded-full shadow-md 
              transition-all duration-300 transform hover:scale-110 
              hover:shadow-lg hover:border-amber-300 hover:text-amber-100"
            >
              📖 Learn More
            </a>
          </div>
        </div>
      </section>

      {/* 🏰 Replaced Video Section with Image */}
      <section className="py-20 px-6 lg:px-20 bg-amber-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* 🖼️ Left Image Instead of Video */}
          <div className="w-full h-[350px] lg:h-[400px] overflow-hidden rounded-2xl shadow-lg">
            <img
              src={Image}
              alt="Heritage Temple"
              className="w-full h-full object-cover rounded-2xl transform hover:scale-105 transition duration-700"
            />
          </div>

          {/* ✨ Right Info Box */}
          <div
            className="relative bg-gradient-to-br from-amber-100 via-yellow-500 to-amber-200 p-10 rounded-3xl shadow-xl border border-amber-300 
            hover:shadow-2xl hover:scale-[1.02] transition-all duration-500"
            data-aos="fade-left"
            data-aos-duration="800"
          >
            <div className="absolute -top-8 left-8 w-16 h-16 bg-amber-600 text-white flex items-center justify-center text-3xl rounded-full shadow-lg">
              🏰
            </div>

            <h2 className="text-4xl font-extrabold text-amber-700 mb-4">
              Why Heritage Tourism?
            </h2>

            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              <span className="font-semibold text-amber-800">Heritage Tourism</span> is a journey
              into the <span className="italic">soul of civilizations</span>, where history breathes
              through art, traditions, and architecture.
            </p>

            <ul className="space-y-3 text-left text-gray-800 font-medium">
              <li className="flex items-center gap-3">✅ Experience cultural diversity</li>
              <li className="flex items-center gap-3">✅ Preserve history for generations</li>
              <li className="flex items-center gap-3">✅ Connect with living traditions</li>
            </ul>

            <button className="mt-8 px-6 py-3 bg-amber-600 text-white rounded-xl shadow-md hover:bg-amber-700 transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* 🏛️ Heritage Sites Section */}
      <section id="explore" className="py-16 px-6 lg:px-20 bg-white relative z-10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-amber-700 mb-12">
            Explore Heritage Sites
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {heritageSites.map((site, index) => (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -100 : 100,
                }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl 
                           transition transform hover:-translate-y-2 overflow-hidden"
              >
                <img
                  src={site.img}
                  alt={site.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-amber-700">{site.title}</h3>
                  <p className="mt-3 text-gray-600">{site.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 🌅 Final CTA */}
      <section className="py-20 px-6 lg:px-20 bg-amber-100 text-center">
        <h2 className="text-4xl font-bold text-amber-800">
          Ready to Explore the Past?
        </h2>
        <p className="mt-6 text-lg text-gray-700 max-w-2xl mx-auto">
          Join us on a journey through time. Discover the beauty of ancient
          cultures, historic sites, and the traditions that shaped our world.
        </p>
        <div className="mt-8">
          <a
            href="#book"
            className="px-8 py-4 bg-amber-600 text-white font-semibold rounded-full shadow-lg hover:bg-amber-700 transition transform hover:scale-105"
          >
            Book Your Journey 🚀
          </a>
        </div>
      </section>
    </div>
  );
}
