import React, { useEffect } from "react";
import { FaLandmark } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

// Reusable Card Component
const MuseumCard = ({ image, title, location, description, index }) => (
  <div
    className="relative group bg-yellow-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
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
      <h3 className="text-2xl font-semibold text-yellow-700">{title}</h3>
      <p className="text-sm text-gray-600 mb-2 font-bold">📍 {location}</p>
      <p className="mt-2 text-gray-600">{description}</p>
    </div>
  </div>
);

export default function Museum() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
    });
  }, []);

  // Museum & Attraction Data
  const museums = [
    {
      image: "https://tourism.jharkhand.gov.in/cms/Application/uploadDocuments/location/355X300/location20220824_140801.jpg",
      title: "Sanskriti Museum & Art Gallery",
      description:
        "Showcasing tribal heritage, artifacts, and cultural history of Jharkhand.",
      location: "Hazaribagh, Jharkhand",
    },
    {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCxoo6ldrtiVmdpJn3Qb6PPGmhJYDGVIqgSA&s",
      title: "Regional Museum",
      description:
        "A rich collection of tribal art, crafts, and anthropological exhibits.",
      location: "Ranchi, Jharkhand",
    },
    {
      image: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcT7SN7b2Kvag4SuLbTOzt1dy8_KgV3egkiOz1pik6wwek-SKYXQEk2bnzq1rnab",
      title: "Science center",
      description:
        " It was inaugurated on November 29, 2010, and is the first science center in the state.",
      location: "Ranchi, Jharkhand",
    },
    {
      image: "https://tourism.jharkhand.gov.in/cms/Application/uploadDocuments/location/355X300/location20220824_135851.jpg",
      title: "Jamshedpur Coin Museum",
      description:
        "This coin museum in East Singhbhum displays a unique collection of ancient and modern coins, banknotes, and medals..",
      location: "East SinghBhum, Jharkhand",
    },
    {
        image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcS-yA7b9b5tpOLNhepDKdaO5INNgGU0mqLlhZuMYHpZhIX3Enkrx4FjdWQAp0eQ",
        title : "Jain Museum",
        description: " “Jain Museum, Giridih preserves timeless relics, inspiring peace, spirituality, and the essence of Jain heritage.",
        location: "Giridih, jharkhand",
    },
       {
        image: "https://jharkhandculture.com/sites/default/files/inline-images/musium.jpg",
        title : "State Museum",
        description: "“State Museum Ranchi showcases Jharkhand’s glorious past, preserving tribal culture, heritage, art, and archaeological treasures.”",
        location: "Hotwar Ranchi",
    },
       {
        image: "https://www.mappls.com/place/PFUI9O_1676552968179_1.png",
        title : "Patkum Museum",
        description: "The museum preserves rare artifacts, manuscripts, tribal heritage, and historical objects of the Patkum region",
        location: "Seraikela Kharsawan, Jharkhand",
    },
       {
        image: "https://static.toiimg.com/thumb/msid-95844853%2Cwidth-1280%2Cheight-720%2Cresizemode-72/95844853.jpg",
        title : "Sir J.C. Bose Museum",
        description: "Established: In 1997, inaugurated by then Governor of Bihar, Akhlaqur Rahman Kidwai.",
        location: "Giridih, Jharkhand",
    },
  ];

  return (
    <div className="overflow-hidden">
      {/* ==== Banner ==== */}
      <div className="relative w-full bg-yellow-900 overflow-hidden">
        <div className="flex items-center justify-center h-72 relative">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1524492449090-1a065f2ab750')`,
            }}
          ></div>
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-5xl font-bold text-white flex items-center justify-center gap-3">
                <FaLandmark /> Museums & Attractions
              </h1>
              <p className="text-lg text-yellow-200 mt-2">
                Discover Jharkhand’s cultural heritage and historic landmarks
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white text-gray-800">
        {/* 🏛 Hero Section */}
        <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center scale-105 animate-pulse-slow"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1535905496755-26ae35d0ae54')",
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-yellow-900/50 to-black/70"></div>

          <div
            className="relative z-10 max-w-3xl text-center px-6"
            data-aos="zoom-in"
            data-aos-duration="1200"
          >
            <h1 className="text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-orange-200 to-yellow-500 drop-shadow-2xl animate-text-glow">
              Explore Museums
            </h1>
            <p className="mt-6 text-xl lg:text-2xl text-gray-200 leading-relaxed">
              🏛 Dive into history, heritage, and cultural wonders of Jharkhand
            </p>

            <div className="mt-8 flex justify-center gap-6">
              <a
                href="#explore"
                className="px-8 py-3 bg-yellow-400 hover:bg-yellow-600 text-white font-semibold rounded-full shadow-lg hover:shadow-yellow-500/50 transition transform hover:scale-105"
              >
                Explore Now
              </a>
            </div>
          </div>
        </section>

        {/* 🌿 Museum Cards */}
        <section
          id="explore"
          className="py-16 px-6 lg:px-20 bg-cover bg-center relative"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1539683255143-73a5e1f6e30d')`,
          }}
        >
          <div className="absolute inset-0 bg-white/85 backdrop-blur-sm"></div>

          <div className="relative max-w-6xl mx-auto p-8 rounded-2xl shadow-xl">
            <h2
              className="text-4xl font-bold text-center text-yellow-800 mb-12 drop-shadow-md"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              Museums & Attractions
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {museums.map((museum, index) => (
                <MuseumCard
                  key={index}
                  image={museum.image}
                  title={museum.title}
                  location={museum.location}
                  description={museum.description}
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
