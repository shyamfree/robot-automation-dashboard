import { useEffect, useState } from "react";

import ApiExecutionDrawer from "../components/ApiExecutionDrawer";


function Testcases() {

  const [flows, setFlows] = useState([]);

  const [expandedFlow, setExpandedFlow] = useState(null);

  const [selectedApi, setSelectedApi] = useState(null);


  useEffect(() => {

    loadFlows();

  }, []);


  function loadFlows() {

    try {

      const stored = localStorage.getItem(
        "selected_execution"
      );

      if (stored) {

        const execution = JSON.parse(stored);

        setFlows(
          execution.tests || []
        );

      } else {

        setFlows([]);
      }

    } catch (err) {

      console.log(err);

      setFlows([]);
    }
  }


  function exportFlowCSV(flow) {

    let csv =
      "TC ID,Method,Endpoint,Status,Status Code\n";

    (flow.apis || []).forEach((api) => {

      csv += `"${api.tc_id || ""}","${api.method || ""}","${api.endpoint || ""}","${api.status || ""}","${api.status_code || ""}"\n`;

    });

    const blob = new Blob(
      [csv],
      { type: "text/csv" }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;

    a.download = `${flow.name || "flow"}.csv`;

    a.click();
  }


  return (

    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">

        Testcase Explorer

      </h1>


      <div className="flex flex-col gap-6">

        {(flows || []).map((flow, index) => (

          <div
            key={index}
            className="bg-[#111C2D] rounded-2xl border border-[#1E293B]"
          >

            {/* FLOW HEADER */}

            <div className="p-6">

              <div className="flex items-center justify-between">

                <div>

                  <h2 className="text-2xl font-bold">

                    {flow.name || "-"}

                  </h2>

                  <div className="text-gray-400 mt-2">

                    {flow.description || "-"}

                  </div>

                </div>

                <div
                  className={`font-bold text-xl ${
                    flow.status === "PASS"
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {flow.status || "-"}
                </div>

              </div>


              {/* SUMMARY */}

              <div className="grid grid-cols-4 gap-5 mt-6">

                <div className="bg-[#081120] p-4 rounded-xl">

                  <div className="text-gray-400">

                    APIs

                  </div>

                  <div className="text-2xl font-bold mt-2">

                    {flow.api_count || 0}

                  </div>

                </div>


                <div className="bg-[#081120] p-4 rounded-xl">

                  <div className="text-gray-400">

                    PASS

                  </div>

                  <div className="text-2xl font-bold mt-2 text-green-500">

                    {flow.pass_count || 0}

                  </div>

                </div>


                <div className="bg-[#081120] p-4 rounded-xl">

                  <div className="text-gray-400">

                    FAIL

                  </div>

                  <div className="text-2xl font-bold mt-2 text-red-500">

                    {flow.fail_count || 0}

                  </div>

                </div>


                <div className="bg-[#081120] p-4 rounded-xl">

                  <div className="text-gray-400">

                    Duration

                  </div>

                  <div className="text-2xl font-bold mt-2">

                    {flow.elapsed || "-"}

                  </div>

                </div>

              </div>


              {/* ACTIONS */}

              <div className="flex gap-4 mt-6">

                <button
                  onClick={() =>
                    setExpandedFlow(
                      expandedFlow === index
                        ? null
                        : index
                    )
                  }
                  className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl font-bold"
                >

                  {
                    expandedFlow === index
                      ? "Hide APIs"
                      : "View APIs"
                  }

                </button>


                <button
                  onClick={() =>
                    exportFlowCSV(flow)
                  }
                  className="bg-green-600 hover:bg-green-700 px-5 py-3 rounded-xl font-bold"
                >

                  Export CSV

                </button>

              </div>

            </div>


            {/* API TABLE */}

            {expandedFlow === index && (

              <div className="border-t border-[#1E293B] overflow-x-auto">

                <table className="w-full">

                  <thead className="bg-[#0B1220]">

                    <tr className="text-left">

                      <th className="p-4">
                        TC ID
                      </th>

                      <th className="p-4">
                        API
                      </th>

                      <th className="p-4">
                        Method
                      </th>

                      <th className="p-4">
                        Endpoint
                      </th>

                      <th className="p-4">
                        Status
                      </th>

                      <th className="p-4">
                        Code
                      </th>

                    </tr>

                  </thead>


                  <tbody>

                    {(flow.apis || []).map((api, apiIndex) => (

                      <tr
                        key={apiIndex}
                        onClick={() =>
                          setSelectedApi(api)
                        }
                        className="border-t border-[#1E293B] hover:bg-[#0F172A] cursor-pointer"
                      >

                        <td className="p-4 font-bold">

                          {api.tc_id || "-"}

                        </td>

                        <td className="p-4">

                          {api.name || "-"}

                        </td>

                        <td className="p-4">

                          {api.method || "-"}

                        </td>

                        <td className="p-4 text-sm">

                          {api.endpoint || "-"}

                        </td>

                        <td
                          className={`p-4 font-bold ${
                            api.status === "PASS"
                              ? "text-green-500"
                              : "text-red-500"
                          }`}
                        >

                          {api.status || "-"}

                        </td>

                        <td className="p-4">

                          {api.status_code || "-"}

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </div>

        ))}

      </div>


      <ApiExecutionDrawer
        api={selectedApi}
        onClose={() =>
          setSelectedApi(null)
        }
      />

    </div>
  );
}

export default Testcases;