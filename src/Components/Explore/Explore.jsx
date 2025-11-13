import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";

export default function ExploreMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef();

  const toggleMenu = () => setOpen(prev => !prev);

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target) && open) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const menuItems = [
    "Adventure Tourism",
    "Eco Tourism",
    "Heritage Tourism",
    "Dams & Lake",
    "Religious Tourism",
    "Spiritual Tourism",
    "Museum & Other",
    "Art and Culture",
    "Rural Tourism"
  ];

  // map item text -> path
 

  return (
    <>
      <button
        onClick={toggleMenu}
        className="px-4 py-2 font-semibold text-white hover:text-green-600 transition"
      >
        EXPLORE <span className="ml-1">▾</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70">
          {/* background image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80')"
            }}
          />

          {/* card */}
          <div ref={menuRef} className="relative bg-white rounded-lg shadow-xl p-6 w-80 text-center z-10">
            <h2 className="text-xl font-bold mb-4">Explore Tourism</h2>


            {menuItems.map((item, index) => {
              let path = "/"; // default

               if (item === "Adventure Tourism") path = "/adventure-tourism";
               else if (item === "Eco Tourism") path = "/eco-tourism";
               else if (item === "Heritage Tourism") path = "/heritage-tourism";
               else if (item === "Dams & Lake") path = "/dams-lakes";
               else if (item === "Religious Tourism") path = "/religious-tourism";
               else if (item === "Spiritual Tourism") path = "/spiritual-tourism";
               else if (item === "Museum & Other") path = "/museum-other";
               else if (item === "Art and Culture") path = "/art-culture";
               else if (item === "Rural Tourism") path = "/rural-tourism";

             return (
             <Link
               key={index}
               to={path}
               className="block px-4 py-2 text-gray-800 hover:bg-gray-100 rounded transition"
              >
               {item}
             </Link>
           );
           })}



   

            <button
              onClick={() => setOpen(false)}
              className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
