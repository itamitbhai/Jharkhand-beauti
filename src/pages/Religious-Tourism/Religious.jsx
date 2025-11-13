
import React, { useEffect } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

import Dewari from "../../assets/dewri-mandir.jpg";
import Jagannath from "../../assets/jagannath-temple.jpg";
import Deoghar from "../../assets/bol-bam.jpg";
import Chhath from "../../assets/chhat.jpg";
import Dhawajadhari from "../../assets/Dhawajdhari.jpg";
import Parasnath from "../../assets/parasnath.jpg";
import Temple from "../../assets/parasnath-jain.jpg";
import Radhakrishna from "../../assets/radhakrishna.jpg";
import Rajrappa from "../../assets/Rajrappa.jpg";
import Shikharjii from "../../assets/shikharjii.jpg";
import Badrakali from "../../assets/badrakali.jpg";
import Basukinath from "../../assets/basukinath.jpg";

// Reusable Activity Card Component
const ActivityCard = ({ image, title, description, location, index }) => (
  <div
    className="relative group bg-yellow-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
    data-aos="fade-up"
    data-aos-delay={index * 50}
    data-aos-duration="800"
  >
    <img
      src={image}
      alt={title}
      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-black/60 flex items-center justify-center gap-2 text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
      <FaMapMarkerAlt className="text-red-400" />
      {location}
    </div>
    <div className="p-6">
      <h3 className="text-2xl font-semibold text-yellow-700">{title}</h3>
      <p className="mt-2 text-gray-600">{description}</p>
    </div>
  </div>
);

export default function Religious() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
    });
  }, []);

  const activities = [
    {
      image: Basukinath,
      title: "Basukinath Dham",
      description:
        "Basukinath Temple, a revered Jyotirlinga site, attracts pilgrims during Shravan Mela for Lord Shiva’s blessings.",
      location: "Deoghar, Jharkhand",
    },
    {
      image: Deoghar,
      title: "Baidyanath Dham",
      description:
        "One of the twelve Jyotirlingas of Lord Shiva, a revered pilgrimage site attracting devotees from all over India.",
      location: "Deoghar, Jharkhand",
    },
    {
      image: Parasnath,
      title: "Parasnath Hill",
      description:
        "The most sacred Jain pilgrimage site, believed to be the place where 20 of the 24 Tirthankaras attained salvation.",
      location: "Giridih, Jharkhand",
    },
    {
      image: Jagannath,
      title: "Jagannath Temple",
      description:
        "Built in 1691, this temple resembles the famous Jagannath Temple of Puri and is known for its Rath Yatra festival.",
      location: "Ranchi, Jharkhand",
    },
    {
      image: Badrakali,
      title: "Maa Chhinnamastika Temple",
      description:
        "A Shakti Peeth, dedicated to Goddess Chhinnamastika, representing self-sacrifice, courage, and devotion.",
      location: "Ramgarh, Jharkhand",
    },
    {
      image: Rajrappa,
      title: "Rajrappa Mandir",
      description:
        "Thousands gather every year to worship the Sun God during the Chhath festival, celebrated with immense devotion.",
      location: "Rajrappa, Jharkhand",
    },
    {
      image: Dewari,
      title: "Dewri Mandir",
      description:
        "Ancient temple of Goddess Durga, where devotees tie threads to fulfill wishes and seek divine blessings.",
      location: "Tamar, Ranchi, Jharkhand",
    },
    {
      image: Parasnath,
      title: "Shikharji (Parasnath Hill)",
      description:
        "One of Jainism’s holiest sites, where twenty of the twenty-four Tirthankaras attained salvation on the hill.",
      location: "Giridih, Jharkhand",
    },
    {
      image: Radhakrishna,
      title: "Radha Krishna Temple",
      description:
        "Peaceful temple dedicated to Lord Krishna and Radha, offering spiritual solace and beautiful devotional atmosphere.",
      location: "Koderma, Jharkhand",
    },
    {
      image: Temple,
      title: "Parasnath Jain Mandir",
      description:
        "One of the holiest Jain temples, located on Parasnath Hill, revered as a sacred pilgrimage site.",
      location: "Giridih, Jharkhand",
    },
    {
      image: Chhath,
      title: "Chhath Puja",
      description:
        "A major festival of Jharkhand, where devotees worship the Sun God with prayers and offerings at rivers and ponds.",
      location: "Jharkhand",
    },
    {
      image: Dhawajadhari,
      title: "Dhwajadhari Temple",
      description:
        "An ancient temple known for its spiritual aura, religious rituals, and cultural importance among devotees in the region.",
      location: "Koderma, Jharkhand",
    },
  ];

  return (
    <div className="overflow-hidden">
      <div className="relative w-full bg-yellow-900 overflow-hidden">
        <div className="flex">
          <div
            className="relative h-72 w-2/5 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1651597177295-c3a0c2cda7f2?q=80&w=1287&auto=format&fit=crop')`,
            }}
          >
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-white">
                  Religious Tourism
                </h1>
                <p className="text-lg text-yellow-200">
                  Discover the Spiritual Heart of Jharkhand
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col w-1/5">
            <img
              src={Parasnath}
              alt="Parasnath"
              className="h-36 object-cover w-full"
            />
            <img
              src={Rajrappa}
              alt="Rajrappa"
              className="h-36 object-cover w-full"
            />
          </div>

          <div className="relative h-72 w-2/5 bg-yellow-50 flex items-center justify-center gap-4">
            <img
              src={Temple}
              alt="Jagannath"
              className="h-48 w-36 object-cover transform rotate-3 shadow-lg border-4 border-white"
            />
            <img
              src={Radhakrishna}
              alt="Temple"
              className="h-48 w-36 object-cover transform -rotate-3 shadow-lg border-4 border-white"
            />
          </div>

          <div className="flex flex-col w-1/5">
            <img
              src={Jagannath}
              alt="Chhinnamastika"
              className="h-36 object-cover w-full"
            />
            <img
              src={Deoghar}
              alt="Chhath Puja"
              className="h-36 object-cover w-full"
            />
          </div>
        </div>
      </div>

      <div className="bg-white text-gray-800">
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center scale-105 animate-pulse-slow"
            style={{
              backgroundImage:
                "url('https://upload.wikimedia.org/wikipedia/commons/5/5c/Baidyanath_Dham_Temple_Deoghar.jpg')",
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-yellow-900/40 to-black/70"></div>

          <div
            className="relative z-10 max-w-3xl text-center px-6"
            data-aos="zoom-in"
            data-aos-duration="1200"
          >
            <h1 className="text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-200 to-yellow-500 drop-shadow-2xl animate-text-glow">
              Religious Tourism
            </h1>
            <p className="mt-6 text-xl lg:text-2xl text-gray-200 leading-relaxed">
              🕉️ Explore the divine temples, sacred rituals, and spiritual
              journeys of Jharkhand.
            </p>

            <div className="mt-8 flex justify-center gap-6">
              <a
                href="#explore"
                className="px-8 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-full shadow-lg hover:shadow-yellow-400/50 transition transform hover:scale-105"
              >
                Explore Now
              </a>
              <a
                href="#about"
                className="px-8 py-3 bg-white/20 backdrop-blur-md border border-yellow-300 text-yellow-200 font-semibold rounded-full shadow-md hover:bg-white/30 transition transform hover:scale-105"
              >
                Learn More 📖
              </a>
            </div>
          </div>
        </section>

        <section className="py-16 px-6 lg:px-20 bg-yellow-50" id="about">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right" data-aos-duration="800">
              <img
                src="https://imgs.search.brave.com/1xvmjV35fqnTwI5JmM4l3FjzOpBdrjdwj1jAeRrk2w0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy81/LzU1L1NoaWtoYXJq/aV9KYWluX3RlbXBs/ZS5qcGc"
                alt="Religious Tourism Jharkhand"
                className="w-full h-full object-cover rounded-2xl shadow-lg"
              />
            </div>

            <div data-aos="fade-left" data-aos-duration="800">
              <h2 className="text-4xl font-bold text-yellow-700 mb-6">
                Why Religious Tourism?
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed bg-white/70 p-6 rounded-2xl shadow-md">
                Religious tourism offers a divine journey of faith and devotion.
                From ancient temples to vibrant rituals, it connects you with
                spirituality, history, and culture while rejuvenating the soul.
              </p>
            </div>
          </div>
        </section>

        <section
          className="py-16 px-6 lg:px-20 bg-cover bg-center relative"
          style={{
            backgroundImage: `url('https://media.istockphoto.com/id/2226125344/photo/shangarh-meadow.webp?a=1&b=1&s=612x612&w=0&k=20&c=x4Am0NGJt4yK-KaD0ZqNPiH7IiCyZ_eRbkFQuH4l7PY=')`,
          }}
        >
          <div className="absolute inset-0 bg-white/80"></div>

          <div className="relative max-w-6xl mx-auto p-6 rounded-2xl shadow-md">
            <h2
              className="text-4xl font-bold text-center text-yellow-700 mb-12"
              data-aos="fade-up"
              data-aos-duration="800"
            >
              Explore Sacred Sites
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activities.map((activity, index) => (
                <ActivityCard
                  key={index}
                  image={activity.image}
                  title={activity.title}
                  description={activity.description}
                  location={activity.location}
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
