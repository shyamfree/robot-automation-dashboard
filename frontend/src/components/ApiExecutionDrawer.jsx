function ApiExecutionDrawer({ api, onClose }) {

  if (!api) return null;

  return (

    <div className="fixed top-0 right-0 w-[900px] h-screen bg-[#0B1220] border-l border-[#1E293B] shadow-2xl z-50 overflow-y-auto">

      <div className="p-6">

        {/* HEADER */}

        <div className="flex items-center justify-between mb-8">

          <div>

            <h1 className="text-3xl font-bold">

              {api.name}

            </h1>

            <div className="text-gray-400 mt-2">

              {api.endpoint}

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

        <div className="grid grid-cols-4 gap-5 mb-8">

          <div className="bg-[#111C2D] p-5 rounded-2xl">

            <div className="text-gray-400">
              TC ID
            </div>

            <div className="text-2xl font-bold mt-2">
              {api.tc_id || "-"}
            </div>

          </div>

          <div className="bg-[#111C2D] p-5 rounded-2xl">

            <div className="text-gray-400">
              Method
            </div>

            <div className="text-2xl font-bold mt-2">
              {api.method}
            </div>

          </div>

          <div className="bg-[#111C2D] p-5 rounded-2xl">

            <div className="text-gray-400">
              Status
            </div>

            <div className={`text-2xl font-bold mt-2 ${
              api.status === "PASS"
                ? "text-green-500"
                : "text-red-500"
            }`}>
              {api.status}
            </div>

          </div>

          <div className="bg-[#111C2D] p-5 rounded-2xl">

            <div className="text-gray-400">
              Status Code
            </div>

            <div className="text-2xl font-bold mt-2">
              {api.status_code || "-"}
            </div>

          </div>

        </div>

        {/* REQUEST */}

        <div className="bg-[#111C2D] rounded-2xl p-6 mb-6">

          <h2 className="text-2xl font-bold mb-5">

            Request

          </h2>

          <div className="grid grid-cols-2 gap-5">

            <div>

              <div className="text-gray-400 mb-3">

                Headers

              </div>

              <pre className="bg-[#081120] p-4 rounded-xl overflow-auto text-sm">
{JSON.stringify(
  api.request_headers,
  null,
  2
)}
              </pre>

            </div>

            <div>

              <div className="text-gray-400 mb-3">

                Body

              </div>

              <pre className="bg-[#081120] p-4 rounded-xl overflow-auto text-sm">
{JSON.stringify(
  api.request_body,
  null,
  2
)}
              </pre>

            </div>

          </div>

        </div>

        {/* RESPONSE */}

        <div className="bg-[#111C2D] rounded-2xl p-6 mb-6">

          <h2 className="text-2xl font-bold mb-5">

            Response

          </h2>

          <div className="grid grid-cols-2 gap-5">

            <div>

              <div className="text-gray-400 mb-3">

                Headers

              </div>

              <pre className="bg-[#081120] p-4 rounded-xl overflow-auto text-sm">
{JSON.stringify(
  api.response_headers,
  null,
  2
)}
              </pre>

            </div>

            <div>

              <div className="text-gray-400 mb-3">

                Body

              </div>

              <pre className="bg-[#081120] p-4 rounded-xl overflow-auto text-sm">
{JSON.stringify(
  api.response_body,
  null,
  2
)}
              </pre>

            </div>

          </div>

        </div>

        {/* VALIDATIONS */}

        <div className="bg-[#111C2D] rounded-2xl p-6">

          <h2 className="text-2xl font-bold mb-5">

            Validations

          </h2>

          <div className="flex flex-col gap-4">

            {api.validations?.length > 0 ? (

              api.validations.map((v, i) => (

                <div
                  key={i}
                  className="bg-[#081120] p-4 rounded-xl"
                >
                  {v}
                </div>

              ))

            ) : (

              <div className="text-gray-400">

                No validations found

              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  );
}

export default ApiExecutionDrawer;