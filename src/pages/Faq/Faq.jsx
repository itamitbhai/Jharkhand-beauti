// src/components/FAQ.jsx
import React, { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle, Info, MapPin, BookOpen, Globe } from "lucide-react";

const faqs = [
  {
    question: "What is Rural Tourism in Jharkhand?",
    answer:
      "Rural tourism in Jharkhand offers authentic experiences in villages, local cuisine, crafts, and nature walks with community guides.",
    icon: <MapPin className="w-6 h-6 text-amber-600" />,
  },
  {
    question: "Do I need prior booking for village stays?",
    answer:
      "Yes, prior booking is recommended to ensure availability since village homestays are limited and personalized.",
    icon: <BookOpen className="w-6 h-6 text-green-600" />,
  },
  {
    question: "Are local guides available for treks and cultural tours?",
    answer:
      "Yes, certified community guides are available for treks, birdwatching, and cultural tours across Jharkhand villages.",
    icon: <Info className="w-6 h-6 text-blue-600" />,
  },
  {
    question: "What food specialties can I try?",
    answer:
      "You can enjoy Dhuska, Pittha, Handia, and Mahua-based dishes cooked in traditional village kitchens.",
    icon: <Globe className="w-6 h-6 text-red-500" />,
  },
  {
    question: "Is it safe to travel in rural Jharkhand?",
    answer:
      "Yes, rural areas are generally safe and welcoming. It is advised to travel with local guides for a smooth experience.",
    icon: <HelpCircle className="w-6 h-6 text-purple-600" />,
  },
  {
    question: "How can I contribute or volunteer?",
    answer:
      "You can participate in local workshops, eco-tourism activities, or contribute by supporting community projects.",
    icon: <BookOpen className="w-6 h-6 text-indigo-600" />,
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-gradient-to-b from-amber-50 to-white py-20 px-6 lg:px-20">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-amber-700 mb-12 drop-shadow-sm">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-2xl p-6 cursor-pointer border border-gray-200 hover:shadow-xl hover:border-amber-400 transition duration-300"
              onClick={() => toggleFAQ(index)}
            >
              {/* Question Row */}
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  {faq.icon}
                  <h3 className="text-lg font-semibold text-gray-900">
                    {faq.question}
                  </h3>
                </div>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-amber-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                )}
              </div>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-40 mt-4" : "max-h-0"
                }`}
              >
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
