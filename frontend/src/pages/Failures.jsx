import { useEffect, useState } from "react";

import { getFailures } from "../services/failureService";

import TestcaseDrawer from "../components/TestcaseDrawer";

import { getLogAnalysis } from "../services/logAnalysisService";

import TestcaseDetailsDrawer
from "../components/TestcaseDetailsDrawer";

function Failures() {

  const [failures, setFailures] = useState([]);

  const [selectedTest, setSelectedTest] = useState(null);

useEffect(() => {

  async function loadFailures() {

    const data = await getLogAnalysis();

    setFailures(
      data.important_logs || []
    );
  }

  loadFailures();

}, []);

  return (

    <div className="flex flex-col gap-6">

      {/* HEADER */}

      <div>

        <h1 className="text-4xl font-bold">
          Failure Analytics Center
        </h1>

        <p className="text-gray-400 mt-2">
          Failed Robot Framework executions
        </p>

      </div>

      {/* FAILURE SUMMARY */}

      <div className="grid grid-cols-3 gap-5">

        <div className="bg-[#111C2D] rounded-3xl p-5 border border-[#1E293B]">

          <p className="text-gray-400 text-sm">
            TOTAL FAILURES
          </p>

          <h1 className="text-5xl font-bold mt-4 text-red-500">
            {failures.length}
          </h1>

        </div>

        <div className="bg-[#111C2D] rounded-3xl p-5 border border-[#1E293B]">

          <p className="text-gray-400 text-sm">
            FAILURE RATE
          </p>

          <h1 className="text-5xl font-bold mt-4 text-yellow-400">
            {failures.length > 0 ? "ACTIVE" : "0%"}
          </h1>

        </div>

        <div className="bg-[#111C2D] rounded-3xl p-5 border border-[#1E293B]">

          <p className="text-gray-400 text-sm">
            MOST RECENT FAILURE
          </p>

          <h1 className="text-xl font-bold mt-6">
            {failures[0]?.name || "None"}
          </h1>

        </div>

      </div>

      {/* FAILURE TABLE */}

      <div className="bg-[#111C2D] rounded-3xl border border-[#1E293B] overflow-hidden">

        <table className="w-full">

          <thead>

            <tr className="border-b border-[#1E293B] text-left">

              <th className="p-5">
                Testcase
              </th>

              <th className="p-5">
                Failure Reason
              </th>

              <th className="p-5">
                Duration
              </th>

              <th className="p-5">
                Start Time
              </th>

            </tr>

          </thead>

          <tbody>

  {failures.map((item, index) => (

    <tr
      key={index}
      onClick={() => setSelectedTest(item)}
      className="border-b border-[#1E293B] hover:bg-[#172033] cursor-pointer"
    >

      <td className="p-5 font-medium">
        {item.substring(0, 80)}
      </td>

      <td className="p-5 text-red-400">
        Robot Execution Insight
      </td>

      <td className="p-5">
        Runtime
      </td>

      <td className="p-5">
        Active
      </td>

    </tr>

  ))}

</tbody>

        </table>

      </div>

      {/* DRAWER */}

      
        <TestcaseDetailsDrawer
  selectedItem={selectedTest}
  onClose={() => setSelectedTest(null)}
/>

    </div>
  );
}

export default Failures;