import React, { useEffect } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";
import Video from "../../assets/eco.mp4";


// Reusable Activity Card Component
const ActivityCard = ({ 
  image, 
  title, 
  description, 
  location, 
  index 
}) => (
  <div 
    className="relative group bg-green-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
    data-aos="fade-up"
    data-aos-delay={index * 50}
    data-aos-duration="800"
  >
    <img
      src={image}
      alt={title}
      className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-110"
    />
    {/* Overlay on hover */}
    <div className="absolute inset-0 bg-black/60 flex items-center justify-center gap-2 text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
      <FaMapMarkerAlt className="text-red-400" />
      {location}
    </div>
    <div className="p-6">
      <h3 className="text-2xl font-semibold text-green-700">{title}</h3>
      <p className="mt-2 text-gray-600">{description}</p>
    </div>
  </div>
);

export default function Eco() {
  // Initialize AOS on component mount
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 100,
    });
  }, []);

  // Activity data array
  const activities = [
    {
      image: "https://media.assettype.com/outlooktraveller%2Fimport%2Fpublic%2Fuploads%2Ffilemanager%2Fimages%2F14-2.jpg?auto=format%2Ccompress&w=640",
      title: "Trikuti",
      description: " its three majestic peaks symbolizing Brahma, Vishnu, and Mahesh. Surrounded by lush greenery, waterfalls, and the origin of the Mayurakshi River, it offers both spiritual significance and scenic beauty.",
      location: "Deoghar, Jharkhand"
    },
    {
      image: "https://pbs.twimg.com/media/Esa17pGW4AEUbpQ.jpg",
      title: "Kiriburu",
      description: "this viewpoint offers one of the most breathtaking sunsets in the region. Witness the golden glow wash over 700+ hills and a blanket of forests spreading into the distance",
      location: "West Singhbhum, Jharkhand"
    },
    {
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/TILAIYA_DAM.jpg/1200px-TILAIYA_DAM.jpg",
      title: "DVC Dam",
      description: "Engage with local communities, learn their traditions, and support their economy.",
      location: "koderma, Jharkhand "
    },
    {
      image: "https://www.financialexpress.com/wp-content/uploads/2019/10/Patratu-lake-resort-top-view-660.jpg",
      title: "Patratu Dam",
      description: "Participate in beach cleanups and marine life protection programs.",
      location: "Patratu, Jharkhand"
    },
    {
      image: "https://housing.com/news/wp-content/uploads/2023/05/Jubilee-Park-Jamshedpur-Fact-guide-f.jpg",
      title: "Jubliee Park",
      description: "Jubilee Park was opened in 1958 as a Golden Jubilee tribute from Tata Steel to the city of Jamshedpur, marking 50 years of the company's and city's journey.",
      location: "Jamshedpur, Jharkhand"
      

    },
    {
      image: "https://www.joonsquare.com/usermanage/image/business/birsa-deer-park-birsa-mrig-vihar-ranchi-34521/birsa-deer-park-birsa-mrig-vihar-ranchi-birsa-deer-park-birsa-mrig-vihar-1.jpg",
      title: "Birsa Deer Park",
      description: "Birsa Deer Park in Kalamati offers a serene escape, where herds of deer roam freely amidst lush Sal forests, creating a peaceful haven for nature lovers..",
      location: "20km from ranchi, kalamati"
    },
    {
      image: "https://i.ytimg.com/vi/ZvpFDSJ-JHw/maxresdefault.jpg",
      title: "Nandan Pahar",
      description: "Nandan Pahar is a delightful hilltop escape near Baidyanath Dham featuring a children’s adventure park, boating, and panoramic Deoghar views wrapped in local mythology..",
      location: "2~3 km from Deoghar"
    },
    {
      image: "https://visitorvenue.com/wp-content/uploads/2024/08/jharna-kund-dham-thumbnail-image-820x480.webp",
      title: "Jharna Kund",
      description: "Jharna Kund Dham—a hidden gem of devotion and natural beauty in Koderma."
,
      location: "13 km from koderma"
    },
     {
      image: "https://tourism.jharkhand.gov.in/cms/Application/uploadDocuments/location/1140X320/location20180518_140558.jpg",
      title: "Kamaldah talab",
      description: "Migratory Birds: During winter, the lake becomes a haven for migratory birds,",
      location: "Latehar"
    },
      {
      image: "https://cdn.tripuntold.com/media/photos/location/2018/11/25/4ed20387-30fa-4f8b-b746-d45d0605d607.jpg",
      title: "Palamu Fort",
      description: ": Detailed view of the fort's bastions and defensive walls.",
      location: "20~km from Daltonganj"
    },
      {
      image: "https://rsis.ramsar.org/sites/default/files/styles/max_650x650/public/RISapp/files/4429582/pictures/IMG_1137.JPG?itok=ocE9Ll-i",
      title: "Udhwa Lake Bird Sanctuaries",
      description: "Learn and participate in sustainable agricultural practices.",
      location: "42~km From Sahebganj"
    },
      {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReVxYCQshOR4rqyA7jHeeIEUmkO61I93ZMAP0Vxkgk2aSfxVrw8mGdoZq6WbXy",
      title: "Sunrise",
      description: "Hill station with panoramic views, multiple waterfalls, dense forests.",
      location: "Netarhat"
    },
      {
      image: "https://etimg.etb2bimg.com/thumb/msid-96318973%2Cwidth-1200%2Cheight-900%2Cresizemode-4/.jpg",
      title: "Lodh fall",
      description: "Hill station with panoramic views, multiple waterfalls, dense forests",
      location: "Near Nehtarhat"
    },
      {
      image: "https://www.dalmawildlife.in/hazaribagh/images/customs/deer.jpg",
      title: "Koderma Sanctuary",
      description: "Rich wildlife & observatory points, accessible northern jungle region",
      location: "koderma, Jharkhand"
    },
      {
      image: "https://mindtrip.ai/cdn-cgi/image/format%3Dwebp%2Cw%3D720/https%3A//iorigin.mindtrip.ai/attractions/a7e4/0dc6/b45b/c8ed/bcbc/e9d5/5550/af1e",
      title: "Topchanchi Sanctuary & Lake imgs",
      description: "Small wildlife reserve with lake and migratory birds.",
      location: "Near Dhanbad, Jharkhand"
    },
      {
      image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQ6KAhJNY06pnUxRaqxp4CMopDlfjKb79O9sA1bh_e-S2DaMwGVjeDhhMzG04fD",
      title: "Dalma Wildlife Sanctuary  image",
      description: "Dalma Wildlife Sanctuary: elephants, forests, hills, and serene beauty.",
      location: "SaraiKela Kharsawan"
    },
      {
      image: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRseytAkLdUqd9ANkhAtNaW7VxXEjM1zRuEzmVPqoCOITAPI1lEZZ0c0Y-MpzuB",
      title: "Patratu Valley",
      description: "Patratu Valley's hairpin bends twist like a snake's journey through a green paradise.",
      location: "Ramgarh Jharkhand"
    },
      {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMPinFf42JJq2ivmCI39a8SwASscTSdln0eFTHK4wiVB2sWtJQunrPB87Zksxg",
      title: "Canary Hill",
      description: " It's a beautiful health resort offering a scenic view.",
      location: "Hazaribagh, Jharkhand"
  },
   {
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQqJr1TrU0thcYhlcEVcYrj7l-zfsKROeiKskJogeGhFfPYcJXH2rW0MliXGdi",
      title: "Khandoli Dam",
      description: " It's a beautiful Dam  offering a scenic view.",
      location: "Giridih, Jharkhand"
    },
    {
      image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQgNdOhyianMvMNi432ukd0V41XhODJwMb9PearaNZ2G9cWsMpeQUOgpEFoSit5",
      title: "Tigore Hill",
      description: " Chained by gravity, we stand on a colossal rock spinning silently through the void.",
      location: "Ranchi, Jharkhand"
    }
    

  ];

  return (
    <div className="overflow-hidden">
      {/* ==== Eco Tourism Banner ==== */}
      <div className="relative w-full bg-green-900 overflow-hidden">
        <div className="flex">
          {/* Left Background with Text */}
          <div
            className="relative h-72 w-2/5 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&auto=format&fit=crop&q=60')`,
            }}
          >
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-white">Eco Tourism</h1>
                <p className="text-lg text-gray-200">Explore Nature, Stay Green</p>
              </div>
            </div>
          </div>

          {/* Middle stacked small images */}
          <div className="flex flex-col w-1/5">
            <img
              src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&auto=format&fit=crop&q=60"
              alt="Forest"
              className="h-36 object-cover w-full"
            />
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600&auto=format&fit=crop&q=60"
              alt="Eco Lake"
              className="h-36 object-cover w-full"
            />
          </div>

          {/* Center angled images */}
          <div className="relative h-72 w-2/5 bg-green-50 flex items-center justify-center gap-4">
            <img
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&auto=format&fit=crop&q=60"
              alt="Eco Park"
              className="h-48 w-36 object-cover transform rotate-3 shadow-lg border-4 border-white"
            />
            <img
              src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600&auto=format&fit=crop&q=60"
              alt="Nature Trail"
              className="h-48 w-36 object-cover transform -rotate-3 shadow-lg border-4 border-white"
            />
          </div>

          {/* Right extra images */}
          <div className="flex flex-col w-1/5">
            <img
              src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=600&auto=format&fit=crop&q=60"
              alt="Waterfall"
              className="h-36 object-cover w-full"
            />
            <img
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&auto=format&fit=crop&q=60"
              alt="Eco Village"
              className="h-36 object-cover w-full"
            />
          </div>
        </div>
      </div>

      <div className="bg-white text-gray-800">
        {/* 🌿 Hero Section */}
       <section
  className="relative h-[90vh] flex items-center justify-center overflow-hidden"
>
  {/* ==== Background with Overlay ==== */}
  <div
    className="absolute inset-0 bg-cover bg-center scale-105 animate-pulse-slow"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')",
    }}
  ></div>
  <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-green-900/40 to-black/70"></div>

  {/* ==== Floating Elements ==== */}
  <div className="absolute top-10 left-10 w-24 h-24 bg-green-400/30 rounded-full blur-3xl animate-bounce-slow"></div>
  <div className="absolute bottom-10 right-10 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl animate-float"></div>

  {/* ==== Center Content ==== */}
  <div
    className="relative z-10 max-w-3xl text-center px-6"
    data-aos="zoom-in"
    data-aos-duration="1200"
  >
    <h1 className="text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-300 via-yellow-200 to-green-500 drop-shadow-2xl animate-text-glow">
      Eco Tourism
    </h1>
    <p className="mt-6 text-xl lg:text-2xl text-gray-200 leading-relaxed">
      🌿 Experience nature responsibly – travel sustainably, conserve
      biodiversity, and live the adventure.
    </p>

    {/* Call to Action */}
    <div className="mt-8 flex justify-center gap-6">
      <a
        href="#explore"
        className="px-8 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-full shadow-lg hover:shadow-green-400/50 transition transform hover:scale-105"
      >
        Explore Now
      </a>
      <a
        href="#video"
        className="px-8 py-3 bg-white/20 backdrop-blur-md border border-green-300 text-green-200 font-semibold rounded-full shadow-md hover:bg-white/30 transition transform hover:scale-105"
      >
        Watch Video 🎥
      </a>
    </div>
  </div>

  {/* ==== Bottom Wave Effect ==== */}
  <div className="absolute bottom-0 w-full overflow-hidden leading-none">
    <svg
      className="relative block w-full h-32 text-green-50"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      viewBox="0 0 1200 120"
    >
      <path
        d="M321.39 56.44c58-10.79 114.16-30.13 172-41.86 82.39-16.73 168.19-17.73 250.45-0.39C853.73 31.06 915.55 53 977.7 72.05c58.47 18.15 117.56 32.05 178.3 38.39V0H0v27.35a600.21 600.21 0 00321.39 29.09z"
        fill="currentColor"
      ></path>
    </svg>
  </div>
</section>


        {/* 🌍 About Section */}
           <section className="py-16 px-6 lg:px-20 bg-green-50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* ==== Left Side Video ==== */}
        <div data-aos="fade-right" data-aos-duration="800">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover rounded-2xl shadow-lg"
          >
            <source src={Video} type="video/mp4" />
            <source src="/assets/eco.webm" type="video/webm" /> {/* optional */}
            <source src="/assets/eco.ogg" type="video/ogg" />   {/* optional */}
            Your browser does not support the video tag.
          </video>
        </div>

        {/* ==== Right Side Text ==== */}
         <div data-aos="fade-left" data-aos-duration="800">
      <h2 className="text-4xl font-bold text-green-700 mb-6">Why Eco Tourism?</h2>
      <p className="text-lg text-gray-600 leading-relaxed bg-white/70 p-6 rounded-2xl shadow-md">
        Eco Tourism promotes responsible travel to natural areas, conserving the
        environment and improving the well-being of local people. It's not just
        a trip – it's a way to connect with nature, culture, and communities in
        the most sustainable way possible.
      </p>
    </div>

      </div>
    </section>


        {/* 🏞️ Activities / Places Section */}
      <section 
        className="py-16 px-6 lg:px-20 bg-white bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1619995745882-f4128ac82ad6?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFja2dyb3VuZCUyMGltYWdlfGVufDB8fDB8fHww')" }} // <-- Replace with your image path
      >
       <div className="max-w-6xl mx-auto bg-white/70 p-6 rounded-2xl shadow-md">
        <h2 
         className="text-4xl font-bold text-center text-green-700 mb-12"
         data-aos="fade-up"
         data-aos-duration="800"
        >
         Explore Eco Tourism Activities
       </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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