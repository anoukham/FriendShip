import React from "react";

const JobSeek = () => {
  return (
    <div className="container mx-auto bg-blue-100 mb-12 py-12 flex flex-col gap-4">
      <div className="text-center flex flex-col gap-4">
        <div className="text-2xl font-bold">Join 10,000+ job seekers</div>
        <div className="text-slate-600">
          Get the career advice, job market trends, and resume tips <br />{" "}
          delivered directly to your inbox every week.
        </div>
      </div>
      <div className="flex flex-col gap-2 w-full items-center">
        <div className="flex gap-4 w-3/4 md:w-2/3 lg:w-3/7">
          <div className="bg-white w-full rounded-md">
            <input
              type="text"
              placeholder="Enter your email"
              className="pl-2 h-9 text-sm"
            />
          </div>
          <button className="bg-blue-500 px-4 rounded-md text-white">Subscribe</button>
        </div>
        <div className="text-slate-600">We care about your data in our {``} <a className="underline text-black" href="">privacy policy.</a> </div>
      </div>
    </div>
  );
};

export default JobSeek;
