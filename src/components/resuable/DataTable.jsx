import React from "react";

const DataTable = ({ data }) => (
  <div className="bg-white dark:bg-[#211F3E] border border-gray-300 dark:border-[#3a3a5a] rounded-lg overflow-hidden">
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm text-gray-700 dark:text-gray-400 border-collapse">
        <thead className="bg-gray-100 dark:bg-[#111124] text-black dark:text-white">
          <tr>
            <th
              rowSpan="2"
              className="p-4 border-r border-gray-300 dark:border-[#3a3a5a]"
            >
              Extension
            </th>
            <th
              rowSpan="2"
              className="p-4 border-r border-gray-300 dark:border-[#3a3a5a]"
            >
              Total Talk Time
            </th>
            <th
              rowSpan="2"
              className="p-4 border-r border-gray-300 dark:border-[#3a3a5a]"
            >
              Total WhatsApp
            </th>
            <th
              rowSpan="2"
              className="p-4 border-r border-gray-300 dark:border-[#3a3a5a]"
            >
              Total Idle
            </th>
            <th
              rowSpan="2"
              className="p-4 border-r border-gray-300 dark:border-[#3a3a5a]"
            >
              Idle Time b/w Calls
            </th>
            <th
              colSpan="2"
              className="p-2 border-b border-gray-300 dark:border-[#3a3a5a] text-center"
            >
              In-Bound
            </th>
            <th
              colSpan="2"
              className="p-2 border-b border-gray-300 dark:border-[#3a3a5a] text-center"
            >
              Out-Bound
            </th>
          </tr>
          <tr className="bg-gray-100 dark:bg-[#111124] text-xs text-black dark:text-white">
            <th className="p-2 border-r border-gray-300 dark:border-[#3a3a5a] text-center">
              Answered
            </th>
            <th className="p-2 border-r border-gray-300 dark:border-[#3a3a5a] text-center">
              UnAnswered
            </th>
            <th className="p-2 border-r border-gray-300 dark:border-[#3a3a5a] text-center">
              Answered
            </th>
            <th className="p-2 text-center">UnAnswered</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              className="border-b border-gray-300 dark:border-[#3a3a5a] hover:bg-gray-50 dark:hover:bg-[#2a2a4a]"
            >
              <td className="p-4 text-black dark:text-gray-400">{row.ext}</td>
              <td className="p-4 text-black dark:text-gray-400">{row.talk}</td>
              <td className="p-4 text-black dark:text-gray-400">{row.wa}</td>
              <td className="p-4 text-black dark:text-gray-400">{row.idle}</td>
              <td className="p-4 text-red-500 dark:text-[#FF4D4D]">
                {row.idleBw}
              </td>
              <td className="p-4 text-center text-black dark:text-gray-400">
                {row.inAns}
              </td>
              <td className="p-4 text-center text-black dark:text-gray-400">
                {row.inUnans}
              </td>
              <td className="p-4 text-center text-black dark:text-gray-400">
                {row.outAns}
              </td>
              <td className="p-4 text-center text-black dark:text-gray-400">
                {row.outUnans}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {/* Pagination footer matching your design */}
    <div className="flex justify-center gap-4 p-4 text-gray-500 dark:text-gray-500 border-t border-gray-300 dark:border-[#3a3a5a]">
      <span>&lt;</span>
      <span className="text-black dark:text-white font-bold">1</span>
      <span>&gt;</span>
    </div>
  </div>
);
export default DataTable;
