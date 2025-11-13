// src/pages/Blogs/Blogs.jsx
import React from "react";

const blogs = [
  {
    id: 1,
    title: "Exploring the Hidden Waterfalls of Jharkhand",
    description:
      "Jharkhand is home to some of India’s most beautiful waterfalls. Discover Hundru, Dassam, and Jonha with breathtaking views and local stories.",
    image: "https://source.unsplash.com/900x500/?waterfall,forest",
    date: "August 20, 2025",
    author: "Travel Jharkhand",
    category: "Travel",
    featured: true,
  },
  {
    id: 2,
    title: "A Culinary Journey Through Jharkhand",
    description:
      "From Dhuska and Pittha to Mahua delicacies, Jharkhand’s cuisine reflects the diversity of its culture and traditions.",
    image: "https://source.unsplash.com/600x400/?food,india",
    date: "August 15, 2025",
    author: "Amit Kumar",
    category: "Food",
  },
  {
    id: 3,
    title: "Top Heritage Sites to Visit in Ranchi",
    description:
      "Ranchi is not just a capital city, it’s full of heritage places, museums, and temples worth exploring for history lovers.",
    image: "https://source.unsplash.com/600x400/?heritage,temple",
    date: "August 10, 2025",
    author: "Travel Team",
    category: "Heritage",
  },
  {
    id: 4,
    title: "Rural Tourism in Jharkhand",
    description:
      "Experience village life through agri trails, local cuisine, and traditional crafts, connecting deeply with communities.",
    image: "https://source.unsplash.com/600x400/?village,india",
    date: "August 5, 2025",
    author: "Rural Explorer",
    category: "Culture",
  },
];

export default function Blogs() {
  const featured = blogs.find((b) => b.featured);

  return (
    <section className="bg-gray-50 py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* ===== Heading ===== */}
        <h1 className="text-4xl font-bold text-center text-amber-700 mb-12">
          Blogs & Articles
        </h1>

        {/* ===== Featured Blog ===== */}
        {featured && (
          <div className="mb-16 relative group">
            <img
              src={featured.image}
              alt={featured.title}
              className="w-full h-[400px] object-cover rounded-2xl shadow-lg group-hover:opacity-90 transition"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 rounded-2xl flex flex-col justify-end p-6 text-white">
              <span className="bg-amber-600 px-3 py-1 text-sm rounded-full self-start mb-3">
                {featured.category}
              </span>
              <h2 className="text-3xl font-bold mb-3">{featured.title}</h2>
              <p className="text-gray-200 mb-4">{featured.description}</p>
              <div className="flex justify-between text-sm">
                <span>{featured.date}</span>
                <span>By {featured.author}</span>
              </div>
            </div>
          </div>
        )}

        {/* ===== Blog Grid ===== */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {blogs
            .filter((b) => !b.featured)
            .map((blog) => (
              <div
                key={blog.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <span className="text-xs uppercase font-semibold text-amber-600">
                    {blog.category}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 mt-2">
                    {blog.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {blog.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{blog.date}</span>
                    <span>By {blog.author}</span>
                  </div>
                  <button className="mt-4 w-full bg-amber-500 hover:bg-amber-600 text-white py-2 px-4 rounded-lg font-semibold transition">
                    Read More
                  </button>
                </div>
              </div>
            ))}
        </div>

        {/* ===== Pagination ===== */}
        <div className="flex justify-center mt-12 space-x-2">
          {[1, 2, 3].map((page) => (
            <button
              key={page}
              className="px-4 py-2 bg-white border rounded-lg shadow-sm hover:bg-amber-500 hover:text-white transition"
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
