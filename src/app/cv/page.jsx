"use client";

import React, { useState } from "react";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";
import Step4 from "./components/Step4";
import Step5 from "./components/Step5";
import Step6 from "./components/Step6";

const page = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="bg-gray-50 h-screen w-full">
      <div className="container mx-auto flex sm:justify-center px-4 sm:w-2/3">
        <div>
          <div className="flex justify-between">
            <div>Job Preferences</div>
            <div>Step {step} of 6</div>
          </div>
          <div className="bg-slate-200 h-2 rounded-full">
            <div
              className={`bg-blue-500 h-2 rounded-full transition-all duration-300
      ${step === 1 && "w-1/6"}
      ${step === 2 && "w-2/6"}
      ${step === 3 && "w-3/6"}
      ${step === 4 && "w-4/6"}
      ${step === 5 && "w-5/6"}
      ${step === 6 && "w-full"}
    `}
            />
          </div>

          <div className="grid grid-cols-6 text-sm mt-2">
            {[
              "Basics",
              "Experience",
              "Education",
              "Skills",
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

          <div>
            {step === 1 && <Step1 />}
            {step === 2 && <Step2 />}
            {step === 3 && <Step3 />}
            {step === 4 && <Step4 />}
            {step === 5 && <Step5 />}
            {step === 6 && <Step6 />}
          </div>

          <div className="flex justify-between py-8 px-4">
            <button
              onClick={() => {
                setStep(step - 1);
              }}
              disabled={step === 1}
              className="text-slate-600 disabled:opacity-40"
            >
              ← Back
            </button>

            <button
              onClick={() => {
                setStep(step + 1);
              }}
              disabled={step === 6}
              className="text-white bg-blue-500 px-6 py-2 rounded-lg disabled:opacity-40"
            >
              Next ￫
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
