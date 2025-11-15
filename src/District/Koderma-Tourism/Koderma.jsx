import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import Teliya from "../../assets/Teliya.jpg"
import waterfall from "../../assets/Birinda.jpg"
import Radha from "../../assets/radhakrishna.jpg"
import Petro from "../../assets/petro.jpg"
import Makamaro from "../../assets/Makamaro.jpg"

export default function KodermaTourismPage() {
  const cardsRef = useRef([]);

  const images = {
    tilaiya: Teliya,
    waterfall: waterfall,
    petro: Petro,
    temple: Radha,
    hills: Makamaro,
  };

  useEffect(() => {
    gsap.from("header", { y: -70, opacity: 0, duration: 0.9, ease: "power3.out" });
    gsap.from(".hero-content", { y: 30, opacity: 0, duration: 0.9, delay: 0.2, ease: "power3.out" });
    gsap.from(".hero-image", { scale: 1.08, opacity: 0, duration: 1.1, delay: 0.25, ease: "power3.out" });

    if (cardsRef.current.length) {
      gsap.from(cardsRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.2,
      });
    }

    const handleMove = (e) => {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `perspective(900px) rotateX(${(-y / rect.height) * 6}deg) rotateY(${(x / rect.width) * 6}deg) scale(1.02)`;
    };

    const handleLeave = (e) => {
      const el = e.currentTarget;
      el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)";
    };

    const nodes = document.querySelectorAll(".interactive-card");
    nodes.forEach((n) => {
      n.addEventListener("mousemove", handleMove);
      n.addEventListener("mouseleave", handleLeave);
    });

    return () => {
      nodes.forEach((n) => {
        n.removeEventListener("mousemove", handleMove);
        n.removeEventListener("mouseleave", handleLeave);
      });
    };
  }, []);

  const attractions = [
    { title: "Tilaiya Dam", desc: "Scenic dam on the Barakar River — picnics & sunsets.", img: images.tilaiya },
    { title: "Vrindaha Falls", desc: "Lush forest waterfall — best after monsoon.", img: images.waterfall },
    { title: "Petro Falls", desc: "Hidden falls accessed by a short trek.", img: images.petro },
    { title: "Hill Temples", desc: "Quiet hilltop temples with panoramic views.", img: images.temple },
    { title: "Makamaro Hills", desc: "Hiking, viewpoints and rural landscapes.", img: images.hills },
  ];

  return (
    <div className="bg-green-50 text-gray-900 min-h-screen">
      <header className="bg-gradient-to-r from-emerald-600 to-sky-600 text-white sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-extrabold tracking-tight">Koderma Tourism</h1>
          <nav className="hidden md:flex gap-6 text-sm opacity-95">
            <a href="#hero" className="hover:underline">Home</a>
            <a href="#attractions" className="hover:underline">Attractions</a>
            <a href="#visit" className="hover:underline">Plan Visit</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
          <div className="md:hidden"></div>
        </div>
      </header>

      {/* HERO */}
      <section id="hero" className="relative">
        <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

          <motion.div
            className="hero-content z-10"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">Discover Koderma</h2>
            <p className="text-lg text-gray-700 mb-6 max-w-xl">
              Explore waterfalls, dams, hill temples and quiet rural landscapes — the Sylvan Valley of Jharkhand.
            </p>

            <div className="flex gap-3 flex-wrap">
              <a href="#attractions" className="px-5 py-3 rounded-md bg-white text-emerald-700 font-semibold shadow">Explore Attractions</a>
              <a href="#visit" className="px-5 py-3 rounded-md bg-emerald-600 text-white font-semibold shadow">Plan Your Visit</a>
            </div>
          </motion.div>

          <motion.div
            className="hero-image rounded-xl overflow-hidden shadow-lg"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
          >
            <img src={images.waterfall} alt="Koderma waterfall" className="w-full h-72 object-cover" />
          </motion.div>
        </div>

        <div className="absolute right-0 top-0 hidden lg:block w-96 h-96 bg-gradient-to-br from-emerald-200/60 to-sky-100/20 rotate-45 transform translate-x-24 -translate-y-24 pointer-events-none"></div>
      </section>

      <section id="attractions" className="py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-3xl font-bold mb-6">Top Attractions</h3>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {attractions.map((a, i) => (
              <div
                key={i}
                ref={(el) => (cardsRef.current[i] = el)}
                className="interactive-card card bg-white rounded-2xl overflow-hidden shadow-lg transform-gpu transition-transform duration-300"
              >
                <img src={a.img} alt={a.title} className="w-full h-48 object-cover" />
                <div className="p-5">
                  <h4 className="text-xl font-semibold mb-2">{a.title}</h4>
                  <p className="text-gray-600 text-sm">{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* plan ko banate hai mast kya  */}

  <motion.section
     id="visit"
     initial={{ opacity: 0, y: 40 }}
     whileInView={{ opacity: 1, y: 0 }}
     transition={{ duration: 0.7 }}
     viewport={{ once: true }}
     className="py-20 bg-gradient-to-b from-white to-emerald-50"
   >
         <div className="max-w-4xl mx-auto px-6 text-center">
         <h3 className="text-4xl font-extrabold text-gray-800 mb-4 leading-tight">
             Plan Your <span className="text-emerald-600">Visit</span>
           </h3>

               <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-10">
                 Best time to visit: <span className="font-semibold text-emerald-700">September–November</span> for waterfalls,
                  and <span className="font-semibold text-emerald-700">November–February</span> for cool trekking adventures.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">

               <a
                    href="#contact"
                     className="px-8 py-3 rounded-full bg-emerald-600 text-white font-semibold shadow-md
                    hover:bg-emerald-700 hover:shadow-lg transition-all duration-300"
                 >
                   Contact Tourism Office
               </a>

                   <a
                      href="#attractions"
                      className="px-8 py-3 rounded-full border-2 border-emerald-600 text-emerald-700 font-semibold
                      hover:bg-emerald-600 hover:text-white transition-all duration-300"
                    >
                     View Attractions
                    </a>
                  </div>
                </div>
    </motion.section>


      <footer id="contact" className="py-12 bg-gradient-to-t from-sky-50 to-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h4 className="font-semibold mb-2">Koderma Tourism</h4>
          <p className="text-gray-600 mb-4">Local tourism office • For bookings & info</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <a className="px-5 py-2 bg-emerald-600 text-white rounded-md" href="tel:+911234567890">Call Office</a>
            <a className="px-5 py-2 border rounded-md" href="mailto:info@koderma.tourism">Email</a>
          </div>

          <p className="text-sm text-gray-500 mt-8">© Koderma Tourism — Prototype</p>
        </div>
      </footer>
    </div>
  );
}
