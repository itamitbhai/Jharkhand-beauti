import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaGithub,
  FaDiscord,
} from "react-icons/fa";
import Logo from "../../assets/Travel.png";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Column 1 - Logo & About */}
          <div>
            <Link to="/" className="flex items-center space-x-3">
              <img src={Logo} alt="Logo" className="h-24" />
              <span className="text-2xl font-bold text-white">Travel Jharkhand</span>
            </Link>
            <p className="mt-4 text-gray-400 text-sm leading-relaxed">
              Discover hidden gems, rural beauty, cultural heritage, and
              adventure tourism across Jharkhand. Explore like never before.
            </p>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-5">Quick Links</h2>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="hover:text-amber-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/tours" className="hover:text-amber-400 transition">
                  Tours & Packages
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-400 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 - Resources */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-5">Resources</h2>
            <ul className="space-y-3">
              <li>
                <Link to="/blogs" className="hover:text-amber-400 transition">
                  Blogs & Articles
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-amber-400 transition">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/support" className="hover:text-amber-400 transition">
                  Support
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-amber-400 transition">
                  Events
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4 - Newsletter */}
          <div>
            <h2 className="text-lg font-semibold text-white mb-5">
              Stay Updated
            </h2>
            <p className="text-gray-400 text-sm mb-3">
              Subscribe to get our latest travel updates, guides & offers.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 w-full rounded-l-lg focus:outline-none text-gray-900"
              />
              <button className="bg-amber-500 px-4 py-2 rounded-r-lg text-white font-semibold hover:bg-amber-600 transition">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Travel Jharkhand. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex space-x-5 mt-4 md:mt-0">
            <a href="#" className="hover:text-amber-400 transition">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-amber-400 transition">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-amber-400 transition">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-amber-400 transition">
              <FaGithub />
            </a>
            <a href="#" className="hover:text-amber-400 transition">
              <FaDiscord />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
