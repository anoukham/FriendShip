"use client";

import React, { useEffect, useState } from "react";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";
import Step4 from "./components/Step4";
import Step5 from "./components/Step5";
import Step6 from "./components/Step6";
import { CircleCheck } from "lucide-react";
import Header from "@/components/general/Header";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useSaveCV } from "@/hooks/useUserCV";
import { savecv } from "@/lib/actions/cvAction";
import { useDispatch } from "react-redux";
import Step7 from "./components/Step7";

const page = () => {
  const dispatch = useDispatch()
  const [step, setStep] = useState(1);
  const {
    data: userData,
    isLoading: userLoading,
    error: userError,
  } = useUserProfile();

  const {
    mutate: saveCV,
    isLoading: usercvLoading,
    isError: usercvError,
    isSuccess: usercvSuccess,
  } = useSaveCV();

  const [cvData, setCvData] = useState({
     firstName: userData?.data?.firstName,
     lastName: userData?.data?.lastName,
    title: "",
     phone: `${userData?.data?.phone?.nationCode || ""} ${userData?.data?.phone?.phoneNumber || ""}`,
    // // location: "",
     email: userData?.data?.email,
    address: "",
    summary: "",

    experience: [],

    education: [],

    skills: [],

    languages: [],
    certificates: [],
        projects: [],

    // employment: "",
    // WorkStyle: "",
    // // preferredLocation: "",
    salaryExpectation: {},
  });

  useEffect(() => {
    if (userData?.data) {
      setCvData({
        firstName: userData.data.firstName || "",
        lastName: userData.data.lastName || "",
        phone: `${userData.data.phone?.nationCode || ""} ${userData.data.phone?.phoneNumber || ""}`,
        email: userData.data.email || "",
        address: userData.data.address || "",
        educations: [],
        experiences: [],
        skills: [],
        languages: [],
        certificates: [],
        projects: [],

        // employment: "",
        // WorkStyle: "",
        // preferredLocation: "",
        salaryExpectation: {},
      });
    }
  }, [userData]);

  const updateCV = (name, value) => {
    setCvData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const canNext = (step, cvData) => {
    switch (step) {
      case 1:
        return cvData.title?.trim() && cvData.summary?.trim();

      case 2:
        return cvData.education && cvData.education.length > 0;

      case 3:
        return (
          Array.isArray(cvData.experience) && cvData.experience.length > 0 || cvData.experiences === null
        );

      case 4:
        return cvData.skills && cvData.skills.length > 0;

      case 5:
        return (
          Array.isArray(cvData.certificates) && cvData.certificates.length > 0 || cvData.certificates === null 
          && Array.isArray(cvData.projects) && cvData.projects.length > 0 || cvData.projects === null
        );

      case 6: 
      return (
          // cvData.employment &&
          // cvData.WorkStyle &&
          cvData.salary?.min &&
          cvData.salary?.max
        );

      default:
        return true;
    }
  };

  const handleSave = async () => {
      
      try {
        await dispatch(savecv(cvData));
      } catch (error) {
        alert("Fail");
      }
    };

  const allowNext = canNext(step, cvData);

  return (
    <div className="bg-gray-50 h-full w-full">
      <Header />
      <div className="container pt-[calc(40px+40px)] mx-auto flex flex-col sm:justify-center px-4">
        <div className="flex justify-between text-sm">
          <div>Job Preferences</div>
          <div>Step {step} of 8</div>
        </div>
        <div className="bg-slate-200 h-2 rounded-full my-2 mx-2 sm:mx-0">
          <div
            className={`bg-blue-500 h-2 rounded-full transition-all duration-300
                ${step === 1 && "w-1/7"}
                ${step === 2 && "w-2/7"}
                ${step === 3 && "w-3/7"}
                ${step === 4 && "w-4/7"}
                ${step === 5 && "w-5/7"}
                ${step === 6 && "w-6/7"}
                ${step === 7 && "w-full"}
              `}
          />
        </div>

        <div className="grid grid-cols-7 text-xs mb-8">
          {[
            "Basics",
            "Education",
            "Experience",
            "Skills and language",
            "certificates and project",
            "Preferences",
            "Review",
          ].map((label, index) => (
            <div
              key={label}
              className={`text-center ${
                step > index + 1
                  ? "text-blue-500"
                  : step === index + 1
                    ? "text-blue-600 font-semibold"
                    : "text-slate-400"
              }`}
            >
              {label}
            </div>
          ))}
        </div>

        <div className="w-full">
          {step === 1 && <Step1 updateCV={updateCV} cvData={cvData} />}
          {step === 2 && <Step4 updateCV={updateCV} cvData={cvData} />}
          {step === 3 && <Step2 updateCV={updateCV} cvData={cvData} />}
          {step === 4 && <Step3 updateCV={updateCV} cvData={cvData} />}
          {step === 5 && <Step7 updateCV={updateCV} cvData={cvData}/>}
          {step === 6 && <Step5 updateCV={updateCV} cvData={cvData} />}
          {step === 7 && (
            <Step6 updateCV={updateCV} cvData={cvData} setStep={setStep} />
          )}
           {step === 8 &&
          <div className="flex justify-center items-center">
          {usercvLoading && <p>Saving...</p>}
          {usercvError && <p>Error saving CV</p>}
          {usercvSuccess && <p>CV saved successfully!</p>}
          </div>
          }
        </div>

        <div className="flex justify-between py-8">
          <button
            onClick={() => {
              setStep(step - 1);
            }}
            disabled={step === 1}
            className="cursor-pointer text-xs sm:text-sm text-slate-600 disabled:opacity-40"
          >
            ← Back
          </button>
          {!allowNext && (
            <p className="text-xs text-amber-500 mt-2 text-right">
              Please complete required fields before continuing
            </p>
          )}

          <button
            disabled={!allowNext || usercvLoading}
            onClick={() => {
              if (!allowNext) return;

              if (step < 7) {
                setStep(step + 1);
              } else {
                setStep(8)
                saveCV(cvData);
                // handleSave()
              }
            }}
            className={`text-black text-xs sm:text-sm px-6 py-2 rounded-lg flex items-center gap-2
             ${allowNext ? "cursor-pointer bg-blue-500" : "bg-slate-300 cursor-not-allowed"}
              `}
          >
            {step < 7 ? (
              <>Next ￫</>
            ) : (
              <>
                Submit Profile
                <CircleCheck size={18} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default page;


