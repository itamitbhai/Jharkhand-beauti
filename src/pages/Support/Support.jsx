// src/components/Support.jsx
import React from "react";
import { Mail, Phone, MessageCircle, Headphones, CreditCard, Map, Settings } from "lucide-react";

export default function Support() {
  return (
    <section className="bg-gradient-to-br from-amber-50 via-white to-amber-100 py-20 px-6 lg:px-20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h2 className="text-4xl font-bold text-center text-amber-700 mb-6">
          We’re Here to Help
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Need assistance with bookings, technical issues, or general inquiries? 
          Our team is always ready to support you.
        </p>

        {/* Support Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-white shadow-lg p-6 rounded-2xl text-center hover:shadow-xl transition">
            <Mail className="w-10 h-10 text-amber-600 mx-auto mb-4" />
            <h3 className="font-semibold text-lg">Email Support</h3>
            <p className="text-gray-600 text-sm mt-2">support@ruraltourism.com</p>
          </div>

          <div className="bg-white shadow-lg p-6 rounded-2xl text-center hover:shadow-xl transition">
            <Phone className="w-10 h-10 text-green-600 mx-auto mb-4" />
            <h3 className="font-semibold text-lg">Call Us</h3>
            <p className="text-gray-600 text-sm mt-2">+91 98765 43210</p>
          </div>

          <div className="bg-white shadow-lg p-6 rounded-2xl text-center hover:shadow-xl transition">
            <MessageCircle className="w-10 h-10 text-blue-600 mx-auto mb-4" />
            <h3 className="font-semibold text-lg">Live Chat</h3>
            <p className="text-gray-600 text-sm mt-2">Available 9AM – 8PM</p>
          </div>

          <div className="bg-white shadow-lg p-6 rounded-2xl text-center hover:shadow-xl transition">
            <Headphones className="w-10 h-10 text-purple-600 mx-auto mb-4" />
            <h3 className="font-semibold text-lg">24/7 Support</h3>
            <p className="text-gray-600 text-sm mt-2">Always here for you</p>
          </div>
        </div>

        {/* Support Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <Map className="w-8 h-8 text-amber-600 mb-4" />
            <h4 className="font-semibold text-lg">Booking & Travel</h4>
            <p className="text-sm text-gray-600">
              Questions about village stays, local guides, or bookings.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <CreditCard className="w-8 h-8 text-green-600 mb-4" />
            <h4 className="font-semibold text-lg">Payments</h4>
            <p className="text-sm text-gray-600">
              Payment failures, refunds, or invoice support.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <Settings className="w-8 h-8 text-blue-600 mb-4" />
            <h4 className="font-semibold text-lg">Technical Support</h4>
            <p className="text-sm text-gray-600">
              Help with website issues, login problems, or account setup.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-3xl mx-auto">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            Send Us a Message
          </h3>
          <form className="space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border text-gray-700 border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full border text-gray-700 border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500"
            />
            <textarea
              rows="4"
              placeholder="How can we help you?"
              className="w-full border text-gray-700 border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-amber-500"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-amber-600 text-white font-semibold py-3 rounded-lg shadow-md hover:bg-amber-700 transition"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
