import {
  Building,
  ChessQueen,
  CircleCheck,
  CircleDollarSign,
  LockKeyhole,
  MapPin,
  Pen,
  User,
} from "lucide-react";
import React from "react";

const Step6 = ({ updateCV, cvData, setStep }) => {
  return (
    <div className="flex flex-col">
      <div className="pb-8">
        <div className="text-lg sm:text-xl font-bold">Review your Profile</div>
        <div className="text-xs sm:text-sm text-slate-600">
          Please double-check your details below. This is exactly what hiring
          managers will see when they view your applocation card.
        </div>
      </div>

      <div className="flex bg-blue-50/40 p-8 items-center gap-4 border-x-1 border-t-1 rounded-t-lg border-slate-200">
        <div className="bg-gray-200 p-8 rounded-full border-4 border-white">
          <User />
        </div>
        <div className="flex justify-between w-full">
          <div>
            <div className="text-lg text-slate-600">
              {cvData?.firstName} {cvData?.lastName}
            </div>
            <div className="text-lg">
              {cvData?.currentJobTitle}
            </div>
            {/* <div className="flex flex-col sm:flex-row sm:gap-4">
              <div className="flex gap-2 text-slate-600 items-center">
                <MapPin size={12} />
                <div className="text-xs">{cvData?.location}</div>
              </div>
              <div className="flex gap-2 text-slate-600 items-center">
                <MapPin size={12} />
                <div className="text-xs">{cvData?.preferredLocation}</div>
              </div>
            </div> */}
          </div>
          {/* <div className="flex gap-2 text-blue-500 text-xs cursor-pointer">
            <Pen className="" size={16} />
            <div>Edit</div>
          </div> */}
        </div>
      </div>

      <div className="bg-white p-8 border-x-1 border-slate-200">
        <div className="flex flex-col gap-8">
          <div className="flex justify-between">
            <div>
              About {``} <span className="bg-gray-300">Me</span>
            </div>

            <Pen 
            onClick={() => {setStep(1)}}
            className="cursor-pointer text-blue-500" size={16} />
          </div>
          <div className="flex flex-col sm:flex-row gap-2 md:gap-0 text-sm">
            <div className="flex flex-col flex-1/2">
              <div className="text-slate-600">Email Address</div>
              <div>{cvData?.email}</div>
            </div>
            <div className="flex flex-col flex-1/2">
              <div className="text-slate-600">Phone</div>
              <div>{cvData?.phone}</div>
            </div>
          </div>
          <div className="text-sm">
            <div className="text-slate-600">Professional Summary</div>
            <div>{cvData?.aboutMe}</div>
          </div>
        </div>
      </div>
      <div className="bg-white p-8 border-x-1 border-slate-200 border-t-1">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between">
            <div>Work Experience</div>

            <Pen 
            onClick={() => {setStep(3)}}
            className="cursor-pointer text-blue-500" size={16} />
          </div>
          <div className="flex flex-wrap gap-4">
            {cvData.experiences?.map((item, index) => (
              <div key={index} className="flex items-center gap-4 border px-4 py-2 rounded-lg border-slate-200 w-1/4">
                <div className="bg-slate-100 p-3 rounded-lg">
                  <Building />
                </div>
                <div>
                  <div className="text-sm">{item.jobTitle}</div>
                  <div className="text-slate-600 text-xs">
                    {item.company} • {item.employment}
                  </div>
                  <div className="text-slate-600 text-xs">
                    {item.startDate} - {item.current ? "Present" : item.endDate}
                  </div>
                </div>
              </div>
            ))}
            {/* <div className="flex flex-1/2 items-center gap-4">
              <div className="bg-slate-100 p-3 rounded-lg">
                <Building />
              </div>
              <div>
                <div className="text-sm">UX Designer</div>
                <div className="text-slate-600 text-xs">
                  TechFlow Inc. • Full-time
                </div>
                <div className="text-slate-600 text-xs">
                  Jan 2021 - Present • 3 yrs 2 mos
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>

      <div className="bg-white flex border border-slate-200">
        <div className="flex flex-1/2 p-6 flex-col gap-4">
          <div className="flex justify-between">
            <div>Skills</div>
            <Pen 
            onClick={() => {setStep(4)}}
            className="cursor-pointer text-blue-500" size={16} />
          </div>
          <div className="text-[10px] sm:text-xs flex flex-wrap gap-2">
            {cvData.skills?.map((item, index) => (
              <div
                key={index}
                className="text-blue-500 bg-blue-50 px-3 py-1 rounded-full border border-blue-100"
              >
                {item.name} {``} <span className="pl-2 text-blue-900">{item.level}</span> 
              </div>
            ))}
          </div>
          <div className="text-[10px] sm:text-xs flex flex-wrap gap-2">
            {cvData.languages?.map((item, index) => (
              <div
                key={index}
                className="text-blue-500 bg-blue-50 px-3 py-1 rounded-full border border-blue-100"
              >
                {item.name} {``} <span className="pl-2 text-blue-900">{item.level}</span> 
              </div>
            ))}
          </div>
        </div>
        <div className="w-px bg-slate-200 mx-4"></div>
        <div className="flex flex-1/2 p-6 flex-col gap-4">
          <div className="flex justify-between">
            <div>Education</div>
            <Pen 
            onClick={() => {setStep(2)}}
            className="cursor-pointer text-blue-500" size={16} />
          </div>
          <div >
            {cvData.educations?.map((item, index) => (
              <div key={index} className="flex flex-col lg:flex-row gap-4 items-center border px-4 py-2 rounded-lg border-slate-200">
                <div className="bg-slate-100 p-3 rounded-lg">
              <ChessQueen />
            </div>
            <div>
              <div>{item.school}</div>
              <div className="text-slate-600 text-sm">{item.degree}</div>
              <div className="text-slate-600 text-sm">{item.fieldOfStudy}</div>
              <div className="text-slate-600 text-sm">
                {item.startDate} - {item.current ? "Present" : item.endDate}
              </div>
            </div>
              </div>
            ))}
            
          </div>
        </div>
      </div>

      <div className="flex flex-col bg-blue-50/40 p-8 gap-4 border-b-1 border-x-1 border-slate-200 rounded-b-lg">
        <div className="flex justify-between">
          <div>Job Preferences</div>
          <Pen 
          onClick={() => {setStep(5)}}
          className="cursor-pointer text-blue-500" size={16} />
        </div>
        <div className="flex flex-wrap gap-8 text-sm">
          <div className="flex gap-2 items-center">
            <div className="text-slate-600">
              <CircleDollarSign size={18} />
            </div>
            <div className="text-slate-600">
              Desired Salary: {``}{" "}
              <span className="text-black">${cvData.salaryExpectation?.min} - ${cvData.salaryExpectation?.max} / {cvData.salary?.period}</span>
            </div>
          </div>
          <div className="flex gap-2 items-center">
            <div className="text-slate-600">
              <CircleDollarSign size={18} />
            </div>
            <div className="text-slate-600">
              Work Type: {``}{" "}
              <span className="text-black">{cvData?.employment} or {cvData?.WorkStyle}</span>
            </div>
          </div>
          <div className="flex gap-2 items-center">
            <div className="text-slate-600">
              <CircleDollarSign size={18} />
            </div>
            <div className="text-slate-600">
              Availability: {``} <span className="text-black">Immediate</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 bg-white p-8 border my-8 border-slate-200 rounded-lg">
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
        <div className="flex justify-center gap-2 items-center">
          <div className="text-green-500">
            <LockKeyhole size={16} />
          </div>
          <div className="text-slate-600 text-sm">
            Your information is Securely encrypted.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step6;
