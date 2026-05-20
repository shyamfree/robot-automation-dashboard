import { useEffect, useState } from "react";

import {
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  XCircle,
  Clock3,
  Activity,
  FileText
} from "lucide-react";


function Reports() {

  const [dashboardData, setDashboardData] = useState(null);

  const [expanded, setExpanded] = useState({});


  useEffect(() => {

    loadData();

  }, []);


  function loadData() {

  try {

    const stored = localStorage.getItem(
      "selected_execution"
    );

    if (!stored) return;

    const execution = JSON.parse(stored);

    setDashboardData(execution);

  } catch (err) {

    console.log(err);
  }
}

  function toggle(index) {

    setExpanded((prev) => ({

      ...prev,

      [index]: !prev[index]

    }));
  }


  if (!dashboardData) {

    return (

      <div className="text-2xl">

        Loading reports...

      </div>
    );
  }


  return (

    <div className="flex flex-col gap-6">

      {/* HEADER */}

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-4xl font-bold">

            Execution Reports

          </h1>

          <p className="text-gray-400 mt-2">

            Human-readable execution analytics

          </p>

        </div>


        <a
          href="http://127.0.0.1:8000/report-html"
          target="_blank"
          className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl font-bold"
        >

          Open Original Report

        </a>

      </div>


      {/* SUMMARY */}

      <div className="grid grid-cols-4 gap-5">

        {/* TOTAL */}

        <div className="bg-[#111C2D] rounded-3xl p-6 border border-[#1E293B]">

          <div className="flex items-center justify-between">

            <p className="text-gray-400 text-sm">

              TOTAL TESTS

            </p>

            <Activity
              size={20}
              className="text-cyan-400"
            />

          </div>

          <h1 className="text-5xl font-bold mt-5">

            {dashboardData.total}

          </h1>

        </div>


        {/* PASS */}

        <div className="bg-[#111C2D] rounded-3xl p-6 border border-[#1E293B]">

          <div className="flex items-center justify-between">

            <p className="text-gray-400 text-sm">

              PASSED

            </p>

            <CheckCircle2
              size={20}
              className="text-green-500"
            />

          </div>

          <h1 className="text-5xl font-bold mt-5 text-green-500">

            {dashboardData.passed}

          </h1>

        </div>


        {/* FAIL */}

        <div className="bg-[#111C2D] rounded-3xl p-6 border border-[#1E293B]">

          <div className="flex items-center justify-between">

            <p className="text-gray-400 text-sm">

              FAILED

            </p>

            <XCircle
              size={20}
              className="text-red-500"
            />

          </div>

          <h1 className="text-5xl font-bold mt-5 text-red-500">

            {dashboardData.failed}

          </h1>

        </div>


        {/* PASS RATE */}

        <div className="bg-[#111C2D] rounded-3xl p-6 border border-[#1E293B]">

          <div className="flex items-center justify-between">

            <p className="text-gray-400 text-sm">

              PASS RATE

            </p>

            <Clock3
              size={20}
              className="text-yellow-400"
            />

          </div>

          <h1 className="text-5xl font-bold mt-5 text-yellow-400">

            {

              dashboardData.total > 0

                ? Math.round(

                    (
                      dashboardData.passed /

                      dashboardData.total
                    ) * 100
                  )

                : 0

            }%

          </h1>

        </div>

      </div>


      {/* TESTCASES */}

      <div className="flex flex-col gap-4">

        {(dashboardData.tests || []).map((test, index) => (

          <div
            key={index}
            className="bg-[#111C2D] border border-[#1E293B] rounded-3xl overflow-hidden"
          >

            {/* HEADER */}

            <div
              onClick={() =>
                toggle(index)
              }
              className="flex items-center gap-5 p-6 cursor-pointer hover:bg-[#1E293B]"
            >

              {

                expanded[index]

                  ? <ChevronDown size={22} />

                  : <ChevronRight size={22} />
              }


              <FileText
                size={20}
                className="text-cyan-400"
              />


              <div className="flex-1">

                <h2 className="text-xl font-bold">

                  {test.name}

                </h2>

                <p className="text-gray-400 mt-2">

                  {

                    test.description ||

                    "No description available"
                  }

                </p>

              </div>


              <div className="flex gap-10">

                <div>

                  <p className="text-gray-400 text-sm">

                    APIs

                  </p>

                  <h3 className="text-xl font-bold mt-2">

                    {test.api_count || 0}

                  </h3>

                </div>


                <div>

                  <p className="text-gray-400 text-sm">

                    Duration

                  </p>

                  <h3 className="text-xl font-bold mt-2">

                    {test.elapsed}

                  </h3>

                </div>


                <div>

                  <p className="text-gray-400 text-sm">

                    Status

                  </p>

                  <h3
                    className={`text-xl font-bold mt-2 ${
                      test.status === "PASS"
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >

                    {test.status}

                  </h3>

                </div>

              </div>

            </div>


            {/* DETAILS */}

            {expanded[index] && (

              <div className="border-t border-[#1E293B] bg-[#0B1220] p-6">

                {/* API TABLE */}

                <div className="overflow-x-auto">

                  <table className="w-full">

                    <thead>

                      <tr className="text-left border-b border-[#1E293B]">

                        <th className="pb-4">

                          TC ID

                        </th>

                        <th className="pb-4">

                          API

                        </th>

                        <th className="pb-4">

                          Method

                        </th>

                        <th className="pb-4">

                          Status Code

                        </th>

                        <th className="pb-4">

                          Status

                        </th>

                      </tr>

                    </thead>


                    <tbody>

                      {(test.apis || []).map((api, apiIndex) => (

                        <tr
                          key={apiIndex}
                          className="border-b border-[#1E293B]"
                        >

                          <td className="py-4">

                            {api.tc_id || "-"}

                          </td>

                          <td className="py-4">

                            {api.name}

                          </td>

                          <td className="py-4">

                            {api.method}

                          </td>

                          <td className="py-4">

                            {api.status_code || "-"}

                          </td>

                          <td
                            className={`py-4 font-bold ${
                              api.status === "PASS"
                                ? "text-green-500"
                                : "text-red-500"
                            }`}
                          >

                            {api.status}

                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

              </div>

            )}

          </div>

        ))}

      </div>

    </div>
  );
}

export default Reports;