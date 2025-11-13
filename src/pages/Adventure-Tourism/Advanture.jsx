import React from "react";
import { FaMapMarkerAlt } from "react-icons/fa";
import { WiDayCloudy } from "react-icons/wi";

export default function AdventureTourismPage() {
  return (
    <div>
      {/* ==== Adventure Tourism Banner ==== */}
      <div className="relative w-full bg-gray-900 overflow-hidden">
        <div className="flex">
          {/* Left Image */}
          <img
            src="https://images.unsplash.com/photo-1542319281-2a3772c20dfc?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHdhdGVyJTIwc3BvcnR8ZW58MHx8MHx8fDA%3D"
            alt="Water Jet"
            className="h-72 object-cover w-1/5"
          />

          {/* Middle Background with Text */}
          <div
            className="relative h-72 w-2/5 bg-cover bg-center"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1652258996404-6016dd31075d?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8d2F0ZXIlMjBzcG9ydCUyMGZvciUyMGpoYXJraGFuZHxlbnwwfHwwfHx8MA%3D%3D/400x300')` }}
          >
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold text-white">Adventure Tourism</h1>
                <p className="text-lg text-gray-300">Let the adventure begin</p>
              </div>
            </div>
          </div>

          {/* Angled Images */}

          <div 
          className="relative h-72 w-2/5 bg-cover bg-center"
          style={{backgroundImage:`url('https://images.unsplash.com/photo-1650551823793-6e358b9d74a4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D/300x400')`}}
          >
             <div className="flex items-center gap-4 w-2/5 justify-center">
            <img
              src="https://images.unsplash.com/photo-1703244193717-9ba216cebd67?q=80&w=1335&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D/150x200"
              alt="Cable Car"
              className="h-48 w-36 object-cover transform rotate-3 shadow-lg border-4 border-white"
            />
            <img
              src="https://images.unsplash.com/photo-1606175063459-796dce40e3aa?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dHJla2luZ3xlbnwwfHwwfHx8MA%3D%3D/150x200"
              alt="Mountain Trek"
              className="h-48 w-36 object-cover transform -rotate-3 shadow-lg border-4 border-white"
            />
          </div>

          </div>


          {/* Right Image */}
          <img
            src="https://images.unsplash.com/photo-1575780684471-ed79a358de9a?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8emlwbGluZXxlbnwwfHwwfHx8MA%3D%3D/200x300"
            alt="Zipline"
            className="h-72 object-cover w-1/5"
          />
        </div>
      </div>


      {/* middle section */}
      <section className="flex flex-col md:flex-row items-center justify-center gap-12 py-12 px-6 bg-white w-full">
      {/* Left Side Images */}
      <div className="relative flex-shrink-0">
        <img
          src="https://images.unsplash.com/photo-1635711517978-3b0ff0a53550?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y2FibGUlMjBjYXJ8ZW58MHx8MHx8fDA%3D/500x500"
          alt="Cable Car"
          className="border-4 border-yellow-600 rounded-sm shadow-lg w-[500px] h-[500px] object-cover"
        />
        <img
          src="https://plus.unsplash.com/premium_photo-1661891527856-3e21f318fa39?q=80&w=1286&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D/300x200"
          alt="Rock Climbing"
          className="absolute bottom-[-40px] left-[70px] border-4 border-yellow-600 rounded-sm shadow-lg w-[300px] h-[200px] object-cover"
        />
      </div>

      {/* Right Side Content */}
      <div className="bg-[#2F4F4F] text-white p-8 max-w-xl border-4 border-yellow-600 md:ml-12">
        <h3 className="text-lg font-bold text-yellow-400 mb-2">
          | Adventure Tourism
        </h3>
        <h2 className="text-3xl font-semibold mb-4">
          The <span className="text-yellow-500 font-bold">Journey</span> of{" "}
          <span className="text-yellow-500 font-bold">Adventure</span> awaits
        </h2>
        <p className="mb-4 text-gray-200 leading-relaxed">
          Jharkhand is gradually becoming a preferred destination of travel and
          adventure enthusiast for its unique topography. The divine natural
          landscape, lush forests, the waterfalls, exotic trekking trails; all
          adds to its adventure journey.
        </p>
        <p className="text-gray-200 leading-relaxed">
          Visit Jharkhand and undertake the adventurous trip with a fascinating
          view of the blue sky and extreme greenery sprawled across the area.
        </p>
      </div>
    </section>

      {/* ==== Our Destination List ==== */}
      <section className="py-12 px-6 bg-gray-50">
        <h2 className="text-3xl text-black font-bold text-center mb-8">Our Destination List</h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {[
            {
              img: "https://images.unsplash.com/photo-1444487233259-dae9d907a740?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Ym9hdHxlbnwwfHwwfHx8MA%3D%3D",
              title: "Koderma",
              distance: "175 KM From Ranchi",
            },
            {
              img: "https://images.unsplash.com/photo-1711992437606-bd676fb6fdf2?q=80&w=1364&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              title: "Adventure Trail",
              distance: "155 KM From Ranchi",
            },
            {
              img: "https://images.unsplash.com/photo-1469366539587-5011c7bf6db8?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGFlcm9zcG9ydCUyMGdsaWRlfGVufDB8fDB8fHww",
              title: "Aerosports (Glider)",
              distance: "250 KM From Ranchi",
            },
            {
              img: "https://images.unsplash.com/photo-1719949122509-74d0a1d08b44?q=80&w=1336&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              title: "Parasailing Training",
              distance: "155 KM From Ranchi",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="relative rounded-xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
            >
              <img src={item.img} alt={item.title} className="w-full h-56 object-cover" />
              <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-4">
                <h3 className="text-white text-lg font-semibold">{item.title}</h3>
                <div className="flex items-center text-yellow-300 mt-1">
                  <FaMapMarkerAlt className="mr-2" />
                  <span className="text-green-400 font-medium">{item.distance}</span>
                  <WiDayCloudy className="ml-2 text-white text-xl" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
