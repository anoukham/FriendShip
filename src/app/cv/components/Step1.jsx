import {
  BadgeCheck,
  Link,
  Link2,
  Mail,
  MapPin,
  Pen,
  Phone,
  User,
} from "lucide-react";
import React, { useState } from "react";

const Step1 = ({ updateCV, cvData }) => {
  console.log("datacv", cvData);
  return (
    <div className="flex flex-col">
      <div className="bg-white sm:p-8 p-4 flex flex-col sm:gap-8 gap-4 rounded-t-lg border border-slate-200 shadow-md shadow-slate-200">
        <div className="flex flex-col sm:gap-2">
          <div className="xext-lg sm:text-xl font-bold">
            Let's start with the basics
          </div>
          <div className="text-slate-600 text-xs sm:text-sm">
            Help companies get to know the real you beyond just your resume.
          </div>
        </div>
        <form className="flex flex-col sm:gap-8 gap-4">
          <div className="flex gap-8 bg-gray-100 p-4 items-center rounded-lg border border-slate-300 border-dashed">
            <div className="bg-green-200 w-fit p-8 rounded-full relative border-2 border-white">
              <User />
              <div className="absolute bottom-0 right-0 rounded-full bg-blue-500 p-2 text-white">
                <Pen size={12} />
              </div>
            </div>
            <div className="flex flex-col gap-2 text-xs sm:text-sm">
              <div className="font-semibold">Profile Photo</div>
              <div className="text-slate-600">
                Upload a friendly photo to help recruiters recognize your.
                Friendly smiles work best!
              </div>

              <button className="cursor-pointer text-xs bg-white px-4 py-1 rounded-md border border-slate-300 w-fit">
                Upload Photo
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-8 text-xs sm:text-sm">
            <div className="flex gap-4">
              <div className="w-full flex flex-col gap-2">
                <div>First Name</div>
                <div className="relative">
                  <User
                    className="absolute z-10 right-2 top-2 bottom-0 text-slate-400"
                    size={18}
                  />
                  <input
                    name="firstName"
                    value={cvData.firstName}
                    onChange={(e) => {
                      updateCV(e.target.name, e.target.value);
                    }}
                    placeholder="e.g. Jane"
                    className="appearance-none rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>
              </div>
              <div className="w-full flex flex-col gap-2">
                <div>Last Name</div>
                <input
                  name="lastName"
                  value={cvData.lastName}
                  onChange={(e) => {
                    updateCV(e.target.name, e.target.value);
                  }}
                  placeholder="e.g. Doe"
                  className="appearance-none rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div>Current Job Title</div>
              <div className="relative">
                <User
                  className="absolute z-10 left-2 top-2 bottom-0 text-slate-400"
                  size={18}
                />
                <input
                  name="currentJobTitle"
                  value={cvData.currentJobTitle}
                  onChange={(e) => {
                    updateCV(e.target.name, e.target.value);
                  }}
                  placeholder="e.g. Senior Product Designer"
                  className="pl-8 appearance-none rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
              <div className="text-xs text-slate-600">
                This helps us match you with relevant opportunities.
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-full flex flex-col gap-2">
                <div>Location</div>
                <div className="relative">
                  <MapPin
                    className="absolute z-10 left-2 top-2 bottom-0 text-slate-400"
                    size={18}
                  />
                  <input
                    name="location"
                    value={cvData.location}
                    onChange={(e) => {
                      updateCV(e.target.name, e.target.value);
                    }}
                    placeholder="City, Country"
                    className="pl-8 appearance-none rounded-sme block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>
              </div>
              <div className="w-full flex flex-col gap-2">
                <div>Phone Number</div>
                <div className="relative">
                  <Phone
                    className="absolute z-10 left-2 top-2 bottom-0 text-slate-400"
                    size={18}
                  />
                  <input
                    name="phone"
                    value={cvData.phone}
                    onChange={(e) => {
                      updateCV(e.target.name, e.target.value);
                    }}
                    placeholder="+1 (555) 000-0000"
                    className="pl-8 appearance-none rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div>
                {/* Linkedln or Portfolio URL {``}{" "}
                <span className="text-slate-600">(Optional)</span> */}
                email
              </div>
              <div className="relative">
                <Mail
                  className="absolute z-10 left-2 top-2 bottom-0 text-slate-400"
                  size={18}
                />
                <input
                  name="email"
                  value={cvData.email}
                  onChange={(e) => {
                    updateCV(e.target.name, e.target.value);
                  }}
                  placeholder="xxx@gamil.com"
                  className="pl-8 appearance-none rounded-sm block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div>About Me</div>
              <textarea
                name="aboutMe"
                value={cvData.aboutMe}
                onChange={(e) => {
                  updateCV(e.target.name, e.target.value);
                }}
                placeholder="Tell us a little bit about yourself..."
                className="h-30 appearance-none bg-slate-100 rounded-sm relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
              ></textarea>
              <div className="text-xs text-slate-600">
                Keep it short and sweet! Tell us what makes you unique.
              </div>
            </div>
          </div>
        </form>
      </div>

      <div className="mt-8 bg-blue-50 p-4 flex gap-2 sm:gap-4 rounded-lg border border-blue-100 shadow-md shadow-slate-200">
        <div className="text-blue-500">
          <BadgeCheck size={22} />
        </div>
        <div className="text-xs sm:text-sm flex flex-col gap-2">
          <div className="font-semibold">Why this matters?</div>
          <div className="text-slate-600">
            Completing your profile increases your chances of being noticed by
            top companies by {``} <span className="text-blue-500">3x</span>. We
            keep your contact info private until you decide to share it.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step1;
