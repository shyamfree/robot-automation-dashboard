function TestcaseDrawer({ testcase, onClose }) {

  if (!testcase) return null;

  return (

    <div className="fixed top-0 right-0 w-[900px] h-screen bg-[#0B1220] border-l border-[#1E293B] shadow-2xl z-50 overflow-y-auto">

      <div className="p-6">

        {/* HEADER */}

        <div className="flex items-center justify-between mb-8">

          <div>

            <h1 className="text-3xl font-bold">
              {testcase.name}
            </h1>

            <div
              className={`mt-3 font-bold text-lg ${
                testcase.status === "PASS"
                  ? "text-green-500"
                  : "text-red-500"
              }`}
            >
              {testcase.status}
            </div>

          </div>

          <button
            onClick={onClose}
            className="bg-red-500 px-5 py-3 rounded-xl font-bold"
          >
            Close
          </button>

        </div>

        {/* SUMMARY */}

        <div className="bg-[#111C2D] rounded-2xl p-5 mb-6">

          <h2 className="text-xl font-bold mb-4">
            Testcase Summary
          </h2>

          <div className="grid grid-cols-2 gap-5">

            <div>

              <div className="text-gray-400 mb-1">
                Description
              </div>

              <div>
                {testcase.description || "-"}
              </div>

            </div>

            <div>

              <div className="text-gray-400 mb-1">
                Expected Result
              </div>

              <div>
                {testcase.expected_result || "-"}
              </div>

            </div>

            <div>

              <div className="text-gray-400 mb-1">
                Elapsed
              </div>

              <div>
                {testcase.elapsed}
              </div>

            </div>

            <div>

              <div className="text-gray-400 mb-1">
                Total Steps
              </div>

              <div>
                {testcase.steps?.length || 0}
              </div>

            </div>

          </div>

        </div>

        {/* EXECUTION FLOW */}

        <div className="flex flex-col gap-6">

          {testcase.steps?.map((step, index) => (

            <div
              key={index}
              className="bg-[#111C2D] rounded-2xl p-5 border border-[#1E293B]"
            >

              {/* STEP HEADER */}

              <div className="flex items-center justify-between mb-5">

                <div>

                  <h2 className="text-xl font-bold">

                    {step.step}

                  </h2>

                  <div className="text-gray-400 mt-1">

                    {step.endpoint}

                  </div>

                </div>

                <div
                  className={`font-bold ${
                    step.status === "PASS"
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {step.status}
                </div>

              </div>

              {/* STATUS */}

              <div className="mb-5">

                <div className="text-gray-400 mb-2">
                  Status Code
                </div>

                <div className="font-bold">
                  {step.status_code || "-"}
                </div>

              </div>

              {/* REQUEST */}

              <div className="mb-6">

                <h3 className="text-lg font-bold mb-3">
                  Request
                </h3>

                <div className="grid grid-cols-2 gap-4">

                  <div>

                    <div className="text-gray-400 mb-2">
                      Headers
                    </div>

                    <pre className="bg-[#081120] p-4 rounded-xl overflow-auto text-sm">
{JSON.stringify(
  step.request_headers,
  null,
  2
)}
                    </pre>

                  </div>

                  <div>

                    <div className="text-gray-400 mb-2">
                      Body
                    </div>

                    <pre className="bg-[#081120] p-4 rounded-xl overflow-auto text-sm">
{JSON.stringify(
  step.request_body,
  null,
  2
)}
                    </pre>

                  </div>

                </div>

              </div>

              {/* RESPONSE */}

              <div className="mb-6">

                <h3 className="text-lg font-bold mb-3">
                  Response
                </h3>

                <div className="grid grid-cols-2 gap-4">

                  <div>

                    <div className="text-gray-400 mb-2">
                      Headers
                    </div>

                    <pre className="bg-[#081120] p-4 rounded-xl overflow-auto text-sm">
{JSON.stringify(
  step.response_headers,
  null,
  2
)}
                    </pre>

                  </div>

                  <div>

                    <div className="text-gray-400 mb-2">
                      Body
                    </div>

                    <pre className="bg-[#081120] p-4 rounded-xl overflow-auto text-sm">
{JSON.stringify(
  step.response_body,
  null,
  2
)}
                    </pre>

                  </div>

                </div>

              </div>

              {/* VALIDATIONS */}

              <div className="mb-6">

                <h3 className="text-lg font-bold mb-3">
                  Validations
                </h3>

                <div className="flex flex-col gap-3">

                  {step.validations?.length > 0 ? (

                    step.validations.map((v, i) => (

                      <div
                        key={i}
                        className="bg-[#081120] p-4 rounded-xl"
                      >
                        {v}
                      </div>

                    ))

                  ) : (

                    <div className="text-gray-400">
                      No validations
                    </div>

                  )}

                </div>

              </div>

              {/* FAILURE */}

              {step.failure_reason && (

                <div>

                  <h3 className="text-lg font-bold text-red-400 mb-3">
                    Failure Reason
                  </h3>

                  <div className="bg-[#2A0F0F] border border-red-500 p-4 rounded-xl text-red-300">

                    {step.failure_reason}

                  </div>

                </div>

              )}

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default TestcaseDrawer;