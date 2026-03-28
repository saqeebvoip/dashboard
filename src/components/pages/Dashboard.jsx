import React from "react";
import StatsCard from "../resuable/StatsCard";
import DataTable from "../resuable/DataTable";
// Make sure StatsCard and DataTable also support dark mode

const Dashboard = () => {
  const tableData = Array(10).fill({
    ext: "902 - Louis",
    talk: "02:21:54",
    wa: "00:00:00",
    idle: "06:38:05",
    idleBw: "1 hour and 53 minutes",
    inAns: "0",
    inUnans: "0",
    outAns: "23",
    outUnans: "71",
  });

  return (
    <div className="text-black dark:text-white">
      {/* Top Grid: Cards + Clock */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6 mb-6">
          <StatsCard title="3CX" calls="6630" talkTime="123:58:26" />
          <StatsCard title="WhatsApp" calls="215" talkTime="08:21:17" />
        </div>
        
        {/* Clock Card */}
        <div className="bg-white dark:bg-[#211F3E] border border-gray-300 dark:border-[#3a3a5a] p-6 rounded-lg flex flex-col justify-center items-center space-y-6 mb-6">
          <h3 className="text-gray-600 dark:text-gray-400 font-bold uppercase">
            Total Talk Time
          </h3>
          <p className="text-5xl font-bold text-black dark:text-white mt-2">
            132:19:43
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            December 24, 2025
          </p>
        </div>
      </div>

      {/* Bottom Grid: Table + Sidebar Widgets */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <div className="xl:col-span-3">
          <DataTable data={tableData} />
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6">
          {/* Top 5 Agents Card */}
          <div className="bg-white dark:bg-[#211F3E] border border-gray-300 dark:border-[#3a3a5a] rounded-lg p-4">
            <h4 className="font-bold text-black dark:text-white mb-4">
              Top 5 Agents
            </h4>
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="flex justify-between py-2 border-b border-gray-300 dark:border-[#111124] text-sm text-black dark:text-gray-300"
                >
                  <span>Louis</span>
                  <span>02:21:54</span>
                </div>
              ))}
          </div>

          {/* Top 5 Idle Time Card */}
          <div className="bg-white dark:bg-[#211F3E] border border-gray-300 dark:border-[#3a3a5a] rounded-lg p-4">
            <h4 className="font-bold text-black dark:text-white mb-4">
              Top 5 Idle Time
            </h4>
            {Array(5)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="flex justify-between py-2 border-b border-gray-300 dark:border-[#111124] text-sm text-black dark:text-gray-300"
                >
                  <span>Rahul Satija</span>
                  <span>9h 0m</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
