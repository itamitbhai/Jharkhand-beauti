import React from "react";

export default function Contact() {
  return (
    <div className="relative min-h-screen bg-gradient-to-r from-orange-50 via-white to-orange-100 flex items-center justify-center px-6 py-12">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left Info Section */}
        <div className="bg-white/70 backdrop-blur-md shadow-xl rounded-2xl p-8 border border-orange-200">
          <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
            Get in touch
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Fill in the form and let’s start a conversation. We’d love to hear from you!
          </p>

          {/* Address */}
          <div className="flex items-center mb-6">
            <div className="p-3 bg-orange-100 rounded-full">
              <svg
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                className="w-6 h-6 text-orange-700"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 11a3 3 0 11-6 0 3 3 0z"
                />
              </svg>
            </div>
            <span className="ml-4 text-md font-semibold text-gray-700">
              Acme Inc, Street, State, Postal Code
            </span>
          </div>

          {/* Phone */}
          <div className="flex items-center mb-6">
            <div className="p-3 bg-orange-100 rounded-full">
              <svg
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                className="w-6 h-6 text-orange-700"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.95.69l1.49 4.47a1 1 0 01-.51 1.21l-2.25 1.13a11 11 0 005.52 5.52l1.13-2.25a1 1 0 011.21-.51l4.47 1.49a1 1 0 01.69.95V19a2 2 0 01-2 2h-1C9.7 21 3 14.28 3 6V5z"
                />
              </svg>
            </div>
            <span className="ml-4 text-md font-semibold text-gray-700">
              +44 1234567890
            </span>
          </div>

          {/* Email */}
          <div className="flex items-center">
            <div className="p-3 bg-orange-100 rounded-full">
              <svg
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                className="w-6 h-6 text-orange-700"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <span className="ml-4 text-md font-semibold text-gray-700">
              info@acme.org
            </span>
          </div>
        </div>

        {/* Right Form Section */}
        <form className="bg-white shadow-xl rounded-2xl p-8 border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Send us a message</h2>

          <div className="mb-4">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div className="mb-4">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div className="mb-4">
            <input
              type="tel"
              name="tel"
              placeholder="Phone Number"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div className="mb-4">
            <textarea
              name="message"
              rows="4"
              placeholder="Your Message"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-orange-700 transition-all duration-300 ease-in-out transform hover:scale-105"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
