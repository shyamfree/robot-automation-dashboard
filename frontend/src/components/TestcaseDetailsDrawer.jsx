function TestcaseDetailsDrawer({

  selectedItem,

  onClose

}) {

  if (!selectedItem) return null;

  return (

    <div className="fixed inset-0 bg-black/60 flex justify-end z-50">

      <div className="w-[700px] h-full bg-[#081120] border-l border-[#1E293B] overflow-y-auto">

        {/* HEADER */}

        <div className="p-6 border-b border-[#1E293B] flex items-center justify-between">

          <div>

            <h1 className="text-2xl font-bold">
              Execution Details
            </h1>

            <p className="text-gray-400 mt-2">
              Human-readable Robot execution insights
            </p>

          </div>

          <button
            onClick={onClose}
            className="bg-red-500 px-4 py-2 rounded-xl font-bold"
          >
            Close
          </button>

        </div>

        {/* CONTENT */}

        <div className="p-6 flex flex-col gap-5">

          {/* RAW EXECUTION */}

          <div className="bg-[#111C2D] rounded-3xl p-5 border border-[#1E293B]">

            <h2 className="text-xl font-bold mb-4">
              Execution Entry
            </h2>

            <div className="text-sm text-green-400 break-words">
              {selectedItem}
            </div>

          </div>

          {/* DETECTED TYPE */}

          <div className="bg-[#111C2D] rounded-3xl p-5 border border-[#1E293B]">

            <h2 className="text-xl font-bold mb-4">
              Detected Insight
            </h2>

            <div className="flex flex-col gap-3 text-sm">

              {selectedItem.includes("Response") && (

                <div className="text-green-400">
                  API Response Detected
                </div>

              )}

              {selectedItem.includes("Validate") && (

                <div className="text-blue-400">
                  Validation Step
                </div>

              )}

              {selectedItem.includes("FAIL") && (

                <div className="text-red-400">
                  Failure Condition
                </div>

              )}

              {selectedItem.includes("serviceId") && (

                <div className="text-yellow-400">
                  Request Parameter Detected
                </div>

              )}

            </div>

          </div>

          {/* HUMAN READABLE */}

          <div className="bg-[#111C2D] rounded-3xl p-5 border border-[#1E293B]">

            <h2 className="text-xl font-bold mb-4">
              Human Readable Interpretation
            </h2>

            <div className="text-gray-300 leading-8 text-sm">

              {selectedItem.includes("Response [200]") && (

                <div>
                  API request executed successfully and
                  returned HTTP 200 response.
                </div>

              )}

              {selectedItem.includes("Response [500]") && (

                <div>
                  Backend application returned internal
                  server error response.
                </div>

              )}

              {selectedItem.includes("Validate Status Code") && (

                <div>
                  Robot Framework validated API status code.
                </div>

              )}

              {selectedItem.includes("script") && (

                <div>
                  Security validation testcase detected.
                  Script injection payload used for API testing.
                </div>

              )}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default TestcaseDetailsDrawer;