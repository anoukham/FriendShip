"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Is FriendShip free for job seekers?",
    a: "Yes, FriendShip is completely free for job seekers. You can browse jobs, apply, and connect with employers at no cost.",
  },
  {
    q: "How does the AI matching work?",
    a: "Our AI analyzes your profile, skills, and preferences to match you with the most relevant job opportunities.",
  },
  {
    q: "Can employers post remote jobs?",
    a: "Absolutely. Employers can post remote, hybrid, or on-site jobs depending on their needs.",
  },
];

const Frequently = () => {
  const [open, setOpen] = useState(null);

  const toggle = (index) => {
    setOpen(open === index ? null : index);
  };

  return (
    <div className="container py-12 px-12 lg:px-24 mx-auto flex flex-col gap-8">
      <div className="font-bold text-center sm:text-2xl">
        Frequently Asked Questions
      </div>

      <div className="flex flex-col gap-4">
        {faqs.map((item, index) => (
          <div key={index} className="bg-white rounded-xl">
            <button
              onClick={() => toggle(index)}
              className="w-full flex justify-between items-center p-4 text-xs sm:text-sm font-semibold cursor-pointer"
            >
              {item.q}
              <ChevronDown
                className={`transition-transform duration-300 ${
                  open === index ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`overflow-hidden transition-all duration-300
                ${open === index ? "max-h-40" : "max-h-0"}
              `}
            >
              <div className="px-4 pb-4 text-xs sm:text-sm text-gray-600">
                {item.a}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Frequently;
