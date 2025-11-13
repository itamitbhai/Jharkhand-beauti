import React, { useEffect } from "react";
import { FaPrayingHands } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";


import Video from "../../assets/Spritiual.mp4";

// Reusable Card Component
const SpiritualCard = ({ image, title, location, description, index }) => (
  <div
    className="relative group bg-indigo-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
    data-aos="fade-up"
    data-aos-delay={index * 50}
    data-aos-duration="800"
  >
    <img
      src={image}
      alt={title}
      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
    />
    <div className="p-6">
      <h3 className="text-2xl font-semibold text-indigo-700">{title}</h3>
              <p className="text-sm text-gray-600 mb-2 font-bold">
          📍 {location}
        </p>

      <p className="mt-2 text-gray-600">{description}</p>
    </div>
  </div>
);

export default function Spiritual() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
    });
  }, []);

  // Spiritual Tourism Data
  const activities = [
    {
  image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTZXwhvlB2klsB1-KbABUHzV00cOjGuzfC5dCoa3Th3aw-G9x8kKrlLC-XYO4DA",
  title: "Radha Soami Satsang Beas",
  description: "Peaceful center for meditation, spiritual discourses, and inner growth.",
  location:""
    },
{
  image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcTEv-J11JS4Dmsq_LMs1-_XsQfsysLKDGCjZC2pNTE-8A-Xw4OS2rJMub3cJGUN",
  title: "Sri Aurobindo Ashram",
  description: "Ashram dedicated to yoga and spirituality, guiding seekers toward inner transformation.",
  location: "Harmu, Ranchi",
},
{
  image: "https://s7ap1.scene7.com/is/image/incredibleindia/gayatri-shaktipeeth-dwarka-gujarat-1-musthead-hero?qlt=82&ts=1726734596211",
  title: "Gayatri Shaktipeeth",
  description: "Spiritual center promoting Gayatri mantra, yajna, and meditation practices.",
  location: "Deoghar, Jharkhand",
},
{
  image: "https://india.anandamarga.org/wp-content/uploads/2023/05/snapshot13-1536x864.png",
  title: "Ananda Marg Ashram",
  description: "Spiritual movement teaching yoga, meditation, and service to humanity.",
  location: "Anandanagar, Giridih",
},
{
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrSUlOmCdL9iVQde6aEa2FrgkvdTRdYreisSxhq25cKg_wLWjL3Gj0FKM_shO2",
  title: "Chinmaya Mission",
  description: "Vedantic spiritual organization spreading Gita knowledge and meditation practices.",
  location: "Morabadi, Ranchi",
},
{
  image: "https://images.news18.com/ibnlive/uploads/2021/10/shirdi-16335087424x3.jpg",
  title: "Shirdi Sai Baba Mandir",
  description: "Famous temple devoted to Sai Baba, known for bhajans, satsangs, and community service.",
  location: "Harmu Road, Ranchi",
},
{
  image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQOYxhaHIQ4d7MSLSM9Wyyvg6thm6mcxJOl3RZr1jm_luDLexFGry31zzHiADzi",
  title: "ISKCON Temple",
  description: "Spiritual center of Krishna consciousness with daily kirtans and devotional programs.",
  location: "Dhurwa, Ranchi",
},
{
  image: "https://www.osho.com/sites/all/themes/osho/images/Osho_resort_Auditorium.jpg",
  title: "Osho Dham Meditation Center",
  description: "Meditation center inspired by Osho, offering dynamic yoga and spiritual healing.",
  location: "Bariatu, Ranchi",
},
{
    image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQacQqA1WDCAkYguDPEr5SG7WqMKCjGU0XiD7gBnRF4JOOUJs-s_hPlbvHVRw4d",
  title: "Ramakrishna Mission Ashram",
  description: "Ashram inspired by Swami Vivekananda focusing on service, spirituality, and meditation.",
  location: "Deoghar, Jharkhand",
},
{
  image: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSemJQRv86EHU5S048eAge6LDjpajctnohSN6cLWMtmPgdyfPl3EysOQjfJ3hbm",
  title: "Yogoda Satsanga Society",
  description: "Founded by Paramahansa Yogananda, teaching Kriya Yoga and meditation techniques.",
  location: "Ranchi, Jharkhand",
},
{
  image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRN7RYA2Iuaf5NZ6bDaDQHs3ZJet5biBtHd--qM-APYDUE4Wgp-y357BPS_r0Vi",
  title: "Kabir Ashram",
  description: "Spiritual center spreading Sant Kabir’s teachings of peace, simplicity, and devotion.",
  location: "Hazaribagh, Jharkhand",
},
{
  image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTagynNuUPh8ur42E_pvgvbnJceMPNcAWCiZPsoqHfc2cdQCLFnr4CpIeTXuEtC",
  title: "Sivananda Ashram",
  description: "Center for yoga and meditation, promoting holistic spiritual living.",
  location: "Ranchi, Jharkhand",
},

   
  ];

  return (
    <div className="overflow-hidden">
      <div className="relative w-full bg-indigo-900 overflow-hidden">
        <div className="flex items-center justify-center h-72 relative">
          <div className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')` }}>
          </div>
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-5xl font-bold text-white">Spiritual Tourism</h1>
              <p className="text-lg text-indigo-200 mt-2">
                Find peace, mindfulness, and a journey within.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white text-gray-800">
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center scale-105 animate-pulse-slow"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0')",
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-indigo-900/40 to-black/70"></div>

          <div
            className="relative z-10 max-w-3xl text-center px-6"
            data-aos="zoom-in"
            data-aos-duration="1200"
          >
            <h1 className="text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-200 to-yellow-500 drop-shadow-2xl animate-text-glow">
              Spiritual Tourism
            </h1>
            <p className="mt-6 text-xl lg:text-2xl text-gray-200 leading-relaxed">
              🌸 Discover inner peace through yoga, meditation, and soulful retreats in Jharkhand.
            </p>

            <div className="mt-8 flex justify-center gap-6">
              <a
                href="#explore"
                className="px-8 py-3 bg-yellow-300 hover:bg-yellow-600 text-white font-semibold rounded-full shadow-lg hover:shadow-indigo-400/50 transition transform hover:scale-105"
              >
                Explore Now
              </a>
              <a
                href="#video"
                className="px-8 py-3 bg-white/20 backdrop-blur-md border border-indigo-300 text-indigo-200 font-semibold rounded-full shadow-md hover:bg-white/30 transition transform hover:scale-105"
              >
                Watch Video 🎥
              </a>
            </div>
          </div>
        </section>


        {/* video section */}

        <section className="py-16 px-6 lg:px-20 bg-indigo-50">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right" data-aos-duration="800">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover rounded-2xl shadow-lg"
              >
                <source src={Video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            <div data-aos="fade-left" data-aos-duration="800">
              <h2 className="text-4xl font-bold text-indigo-700 mb-6">
                Why Spiritual Tourism?
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed bg-white/70 p-6 rounded-2xl shadow-md">
                Spiritual tourism provides an opportunity to disconnect from chaos 
                and reconnect with your inner self. Through meditation, yoga, and 
                soulful retreats, it fosters peace, mindfulness, and holistic well-being.
              </p>
            </div>
          </div>
        </section>

          <section
  id="explore"
  className="py-16 px-6 lg:px-20 bg-cover bg-center relative"
  style={{
    backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')`,
  }}
>
  <div className="absolute inset-0 bg-white/80 backdrop-blur-sm"></div>

  <div className="relative max-w-6xl mx-auto p-8 rounded-2xl shadow-xl">
    <h2
      className="text-4xl font-bold text-center text-indigo-800 mb-12 drop-shadow-md"
      data-aos="fade-up"
      data-aos-duration="800"
    >
      Spiritual Experiences
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {activities.map((activity, index) => (
        <SpiritualCard
          key={index}
          image={activity.image}
          title={activity.title}
          location={activity.location}
          description={activity.description}
          index={index}
        />
      ))}
    </div>
  </div>
</section>

      </div>
    </div>
  );
}
