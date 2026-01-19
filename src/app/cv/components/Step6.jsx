import { Pen, User } from "lucide-react";
import React from "react";

const Step6 = () => {
  return (
    <div className="flex flex-col">
      <div>
        <div>Review your Profile</div>
        <div>
          Please double-check your details below. This is exactly what hiring
          managers will see when they view your applocation card.
        </div>
      </div>

      <div className="flex bg-blue-50 p-8">
        <div className="bg-gray-200 p-8 rounded-full">
          <User />
        </div>
        <div>
          <div>Alex Johnson</div>
          <div>Senior Product Designer</div>
          <div>Seattle, Wa</div>
        </div>
      </div>
      <div className="bg-white p-8 mb-8">
        <div className="flex flex-col gap-8">
          <div className="flex justify-between">
            <div>About You</div>

            <Pen />
          </div>
          <div className="flex">
            <div>
              <div>Email Address</div>
              <div>alex.johnson@example.com</div>
            </div>
            <div>
              <div>Phone</div>
              <div>+1 (555) 123-4567</div>
            </div>
          </div>
          <div>
            <div>Professional Summary</div>
            <div>
              Passionate Product Designer with a focus on user-centered design
              and accessibility. Experienced in leading design systems and
              collaborating with cross-functinal teams to deliver high-quality
              digital products. Always eager to learn new technologies and
              improve user experiences.
            </div>
          </div>
        </div>
        <div>
          <div className="flex justify-between">
            <div>Work Experience</div>

            <Pen />
          </div>
          <div className="flex flex-col">
            <div className="flex flex-1/2">
              <div></div>
              <div>
                <div>Senior Product Designer</div>
                <div>TechFlow Inc. • Full-time</div>
                <div>Jan 2021 - Present • 3 yrs 2 mos</div>
              </div>
            </div>
            <div className="flex flex-1/2">
              <div></div>
              <div>
                <div>UX Designer</div>
                <div>TechFlow Inc. • Full-time</div>
                <div>Jan 2021 - Present • 3 yrs 2 mos</div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex">
          <div className="flex flex-1/2 flex-col">
            <div className="flex justify-between">
              <div>Skills</div>
              <Pen />
            </div>
            <div></div>
          </div>
          <div className="flex flex-1/2 flex-col">
            <div className="flex justify-between">
              <div>Education</div>
              <Pen />
            </div>
            <div className="flex gap-4">
              <div></div>
              <div>
                <div>University of Washington</div>
                <div>Bachelor's in Design</div>
                <div>2014 - 2018</div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div>Job Preferences</div>
          <div className="flex gap-8">
            <div>
              <div></div>
              <div>Desired Salary: $120k - $150k / year</div>
            </div>
            <div>
              <div></div>
              <div>Work Type: Remote or Hybrid</div>
            </div>
            <div>
              <div></div>
              <div>Availability: Immediate</div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white p-8">
        <div className="flex">
          <div></div>
          <div>
            <div>I agree to the Terms of Service and Privacy Policy</div>
            <div>
              By clicking submit, you agree to FirendShip's Community
              Guidelines. We care about your privacy and will nerver share your
              contact details without your permission.
            </div>
          </div>
        </div>
        <div className="flex justify-between py-8">
          <button className="border border-slate-300 px-4 rounded-lg">
            ← Back
          </button>
          <button className="text-white bg-blue-500 px-6 py-2 rounded-lg">
            Submit Profile
          </button>
        </div>
        <div className="flex justify-center">
            <div></div>
            <div>Your information is Securely encrypted.</div>
        </div>
      </div>
    </div>
  );
};

export default Step6;
