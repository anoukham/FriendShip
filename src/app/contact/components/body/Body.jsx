import React from "react";
import ContentLeft from "./ContentLeft";
import ContentRight from "./ContentRight";

const Body = () => {
  return (
    <div className="container mx-auto py-12">
      <div className="flex flex-col px-4 md:px-0 md:flex-row gap-16 pb-12">
        <div className="flex-2/4">
          <ContentLeft />
        </div>
        <div className="flex-1/4">
          <ContentRight />
        </div>
      </div>
      <div className="py-8 text-slate-300">
        <hr />
      </div>
      <div className="flex flex-col gap-4 items-center pb-4">
        <div className="text-slate-600 text-xs md:text-sm">
          Looking for quick answers?
        </div>
        <a className="text-blue-500 text-xs md:text-sm font-semibold" href="">
          Visit our Support Center & FAQ ￫
        </a>
      </div>
    </div>
  );
};

export default Body;
