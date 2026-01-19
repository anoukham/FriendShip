import React from "react";

const Step5 = () => {
  return (
    <div className="flex gap-8">
      <div className="flex flex-col flex-3/4 bg-white p-8">
        <div>
          <div>What kind of work are you looking for?</div>
          <div>
            Help us match you with companies that fit your lifestyle and career
            goals.
          </div>
        </div>
        <div>
          <div>
            <div>Desired Job Titles</div>
            <div>Add up to 5 job titles you are open to.</div>
          </div>
          <div className="bg-slate-100 px-4 py-2">Search</div>
        </div>
        <div>
          <div>Employment Type</div>
          <div></div>
        </div>
        <div>
          <div>Work Style</div>
          <div></div>
        </div>
        <div>
          <div className="flex justify-between gap-4">
            <div>
              <div>Preferred Location</div>
              <input 
            className="appearance-none bg-slate-100 rounded-sm relative block px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
            />
            </div>
            <div>
              <div>Salary Expectations</div>
              <div className="flex items-center gap-4">
                <input className="appearance-none bg-slate-100 rounded-sm relative block px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm" />
                <div> - </div>
                <input className="appearance-none bg-slate-100 rounded-sm relative block px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900  focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm" />
              </div>
            </div>
          </div>
          <div className="flex justify-between">
            <div>I am open to relocation</div>
            <div>per year </div>
          </div>
        </div>
        <div className="text-slate-200">
            <hr />
        </div>
        <div className='flex justify-between py-8'>
                <button className='border border-slate-300 px-4 rounded-lg'>← Back</button>
                <button className='text-white bg-blue-500 px-6 py-2 rounded-lg'>Next: Review ￫</button>
            </div>
      </div>
      <div className="flex flex-col flex-1/4 gap-8">
      <div className="bg-white rounded-lg p-4">
        <div>
            <div></div>
            <div>FRIENDSHIP TIP</div>
        </div>
        <div>Increase your visibility</div>
        <div>Being flexible with your location or work style can increase your job matches by up to 40%</div>
      </div>
      <div className="bg-gradient-to-r from-blue-500 to-blue-700 p-4 text-white rounded-lg">
        <div></div>
        <div>Salary Transparency</div>
        <div>Defining a clear salary range helps us filter out opportunities that don't match your financial needs.</div>
      </div>
      </div>
    </div>
  );
};

export default Step5;
