import React from "react";

const StatsCard = ({ title, calls, talkTime }) => (
  <div className="bg-white dark:bg-[#1f1f3e] border border-gray-300 dark:border-[#3a3a5a] rounded-lg p-6 w-full">
    <div className="dark:bg-[#75ff75]">
      <h3 className="text-gray-700 dark:text-gray-300 font-bold mb-4 tracking-wide uppercase">
        {title}
      </h3>
      <div className="grid grid-cols-2 gap-4">
        <div className="border-r border-gray-300 dark:border-[#3a3a5a]">
          <p className="text-gray-600 dark:text-gray-400 text-xs uppercase mb-1">
            Total Calls
          </p>
          <p className="text-3xl font-bold text-black dark:text-white">
            {calls}
          </p>
        </div>
        <div className="pl-4">
          <p className="text-gray-600 dark:text-gray-400 text-xs uppercase mb-1">
            Talk Time
          </p>
          <p className="text-3xl font-bold text-black dark:text-white">
            {talkTime}
          </p>
        </div>
      </div>
    </div>
  </div>
);
export default StatsCard;
