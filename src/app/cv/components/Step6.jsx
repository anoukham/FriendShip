import { Building, ChessQueen, CircleCheck, CircleDollarSign, LockKeyhole, MapPin, Pen, User } from "lucide-react";
import React from "react";

const Step6 = () => {
  return (
    <div className="flex flex-col">
      <div className="pb-8">
        <div className="sm:text-lg font-semibold">Review your Profile</div>
        <div className="text-xs sm:text-sm text-slate-600">
          Please double-check your details below. This is exactly what hiring
          managers will see when they view your applocation card.
        </div>
      </div>

      <div className="flex bg-blue-50/40 p-8 items-center gap-4 border-x-1 border-t-1 rounded-t-lg border-slate-200">
        <div className="bg-gray-200 p-8 rounded-full border-4 border-white">
          <User />
        </div>
        <div>
          <div>Alex Johnson</div>
          <div className="text-sm text-slate-600">Senior Product Designer</div>
          <div className="flex flex-col sm:flex-row sm:gap-4">
            <div className="flex gap-2 text-slate-600 items-center">
              <MapPin size={12} />
              <div className="text-xs">Seattle, Wa</div>
            </div>
            <div className="flex gap-2 text-slate-600 items-center">
              <MapPin size={12} />
              <div className="text-xs">7 Years Exp.</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 border-x-1 border-slate-200">
        <div className="flex flex-col gap-8">
          <div className="flex justify-between">
            <div>
              About {``} <span className="bg-gray-300">You</span>
            </div>

            <Pen className="text-blue-500" size={16} />
          </div>
          <div className="flex flex-col sm:flex-row gap-2 md:gap-0 text-sm">
            <div className="flex flex-col flex-1/2">
              <div className="text-slate-600">Email Address</div>
              <div>alex.johnson@example.com</div>
            </div>
            <div className="flex flex-col flex-1/2">
              <div className="text-slate-600">Phone</div>
              <div>+1 (555) 123-4567</div>
            </div>
          </div>
          <div className="text-sm">
            <div className="text-slate-600">Professional Summary</div>
            <div>
              Passionate Product Designer with a focus on user-centered design
              and accessibility. Experienced in leading design systems and
              collaborating with cross-functinal teams to deliver high-quality
              digital products. Always eager to learn new technologies and
              improve user experiences.
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white p-8 border-x-1 border-slate-200 border-t-1">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between">
            <div>Work Experience</div>

            <Pen className="text-blue-500" size={16} />
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex flex-1/2 items-center gap-4">
              <div className="bg-slate-100 p-3 rounded-lg">
                <Building />
              </div>
              <div>
                <div>Senior Product Designer</div>
                <div className="text-slate-600 text-sm">
                  TechFlow Inc. • Full-time
                </div>
                <div className="text-slate-600 text-sm">
                  Jan 2021 - Present • 3 yrs 2 mos
                </div>
              </div>
            </div>
            <div className="flex flex-1/2 items-center gap-4">
              <div className="bg-slate-100 p-3 rounded-lg">
                <Building />
              </div>
              <div>
                <div>UX Designer</div>
                <div className="text-slate-600 text-sm">
                  TechFlow Inc. • Full-time
                </div>
                <div className="text-slate-600 text-sm">
                  Jan 2021 - Present • 3 yrs 2 mos
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white flex border border-slate-200">
        <div className="flex flex-1/2 p-6 flex-col gap-4">
          <div className="flex justify-between">
            <div>Skills</div>
            <Pen className="text-blue-500" size={16} />
          </div>
          <div className="text-[10px] sm:text-xs flex flex-wrap gap-2">
            {[
              "Figma",
              "Prototyping",
              "HTML/CSS",
              "User Research",
              "Wireframing",
            ].map((type, index) => (
              <div key={index} className="text-blue-500 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                {type}
              </div>
            ))}
          </div>
        </div>
        <div className="w-px bg-slate-200 mx-4"></div>
        <div className="flex flex-1/2 p-6 flex-col gap-4">
          <div className="flex justify-between">
            <div>Education</div>
            <Pen className="text-blue-500" size={16} />
          </div>
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="bg-slate-100 p-3 rounded-lg">
              <ChessQueen />
            </div>
            <div>
              <div>University of Washington</div>
              <div className="text-slate-600 text-sm">Bachelor's in Design</div>
              <div className="text-slate-600 text-sm">2014 - 2018</div>
            </div>
          </div>
        </div>
      </div>

        <div className="flex flex-col bg-blue-50/40 p-8 gap-4 border-b-1 border-x-1 border-slate-200 rounded-b-lg">
        <div className="flex justify-between">
            <div>Job Preferences</div>
            <Pen className="text-blue-500" size={16} />
          </div>
        <div className="flex flex-wrap gap-8 text-sm">
          <div className="flex gap-2 items-center">
            <div className="text-slate-600">
              <CircleDollarSign size={18}/>
            </div>
            <div className="text-slate-600">Desired Salary: {``} <span className="text-black">$120k - $150k / year</span></div>
          </div>
          <div className="flex gap-2 items-center">
            <div className="text-slate-600">
              <CircleDollarSign size={18}/>
            </div>
            <div className="text-slate-600">Work Type: {``} <span className="text-black">Remote or Hybrid</span></div>
          </div>
          <div className="flex gap-2 items-center">
            <div className="text-slate-600">
              <CircleDollarSign size={18}/>
            </div>
            <div className="text-slate-600">Availability: {``} <span className="text-black">Immediate</span></div>
          </div>
        </div>
        </div>

      <div className="bg-white p-8 border my-8 border-slate-200 rounded-lg">
        <div className="flex gap-2">
          <div>
            <input type="checkbox" className="bg-slate-100 w-4 h-4" />
          </div>
          <div className="text-sm">
            <div>I agree to the Terms of Service and Privacy Policy</div>
            <div className="text-slate-600">
              By clicking submit, you agree to FirendShip's Community
              Guidelines. We care about your privacy and will nerver share your
              contact details without your permission.
            </div>
          </div>
        </div>
        <div className="flex justify-between py-8 gap-4 text-sm">
          <button className="border border-slate-300 flex-2/6 py-2 rounded-lg">
            ← Back
          </button>
          <button className="text-white justify-center flex flex-4/6 gap-2 items-center bg-blue-500 py-2 rounded-lg">
            <div>Submit Profile</div>
            <CircleCheck size={18}/>
          </button>
        </div>
        <div className="flex justify-center gap-2 items-center">
          <div className="text-green-500">
            <LockKeyhole size={16}/>
          </div>
          <div className="text-slate-600 text-sm">Your information is Securely encrypted.</div>
        </div>
      </div>
    </div>
  );
};

export default Step6;
