import React from "react";

const ContentLeft = () => {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <div className="font-semibold text-lg md:text-xl">
          Send us a message
        </div>
        <div className="text-slate-600 text-xs md:text-sm">
          Fill out form below and we'll get back to you within 24 hours.
        </div>
      </div>
      <div className="flex flex-col gap-8">
        <div className="flex gap-4">
          <div className="flex-1/2">
            <div className="text-sm md:text-base">Full Name</div>
            <input
              className="w-full bg-white border border-slate-300 rounded-lg p-2"
              type="text"
              placeholder="Jane Doe"
            />
          </div>
          <div className="flex-1/2">
            <div className="text-sm md:text-base">Email Address</div>
            <input
              className="w-full bg-white border border-slate-300 rounded-lg p-2"
              type="text"
              placeholder="jane@example.com"
            />
          </div>
        </div>
        <div>
          <div className="text-sm md:text-base">I am a...</div>
          <select className="w-full bg-white border cursor-pointer border-slate-300 rounded-lg p-2">
            <option value="" disabled>
              Select an option
            </option>
            <option value="fruit">Fruit</option>
            <option value="vegetable">Vegetable</option>
            <option value="meat">Meat</option>
          </select>
        </div>
        <div>
          <div className="text-sm md:text-base">Your Message</div>
          <input
            className="w-full md:h-30 lg:h-50 bg-white border border-slate-300 rounded-lg p-2"
            type="text"
            placeholder="How can we help you today?"
          />
        </div>
      </div>
      <div className="bg-blue-500 w-fit px-4 py-2 rounded-lg shadow-lg">
        <button className="text-sm md:text-base text-white">
          Send Message
        </button>
      </div>
    </div>
  );
};

export default ContentLeft;
