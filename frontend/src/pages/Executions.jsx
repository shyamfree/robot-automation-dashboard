import { useEffect, useState } from "react";

import {
  Pencil,
  FolderOpen
} from "lucide-react";


function Executions() {

  const [executions, setExecutions] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [editedName, setEditedName] = useState("");


useEffect(() => {

  loadExecutions();

  window.addEventListener(
    "focus",
    loadExecutions
  );

  return () => {

    window.removeEventListener(
      "focus",
      loadExecutions
    );
  };

}, []);


  async function loadExecutions() {

    const response = await fetch(
      "http://127.0.0.1:8000/executions"
    );

    const data = await response.json();

    setExecutions(data || []);
  }


  async function renameExecution(id) {

    await fetch(
      `http://127.0.0.1:8000/executions/${id}`,
      {
        method: "PUT",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          name: editedName
        })
      }
    );

    setEditingId(null);

    loadExecutions();
  }


  function loadExecution(execution) {

    localStorage.setItem(
      "selected_execution",
      JSON.stringify(execution.data)
    );

    alert(
      "Execution loaded successfully. Open Dashboard or Logs page."
    );
  }


  return (

    <div>

      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          Execution History
        </h1>

        <p className="text-gray-400 mt-2">
          Historical Robot Framework executions
        </p>

      </div>


      <div className="bg-[#111C2D] rounded-3xl border border-[#1E293B] overflow-hidden">

        <table className="w-full">

          <thead className="bg-[#0B1424]">

            <tr>

              <th className="text-left p-5">
                Execution Name
              </th>

              <th className="text-left p-5">
                Timestamp
              </th>

              <th className="text-left p-5">
                Total
              </th>

              <th className="text-left p-5">
                Passed
              </th>

              <th className="text-left p-5">
                Failed
              </th>

              <th className="text-left p-5">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {(executions || []).map((execution) => {

              const tests =
                execution.data?.tests || [];

              const total =
                tests.length;

              const passed =
                tests.filter(
                  t => t.status === "PASS"
                ).length;

              const failed =
                tests.filter(
                  t => t.status === "FAIL"
                ).length;

              return (

                <tr
                  key={execution.id}
                  className="border-t border-[#1E293B]"
                >

                  {/* NAME */}

                  <td className="p-5">

                    {editingId === execution.id ? (

                      <input
                        autoFocus
                        value={editedName}
                        onChange={(e) =>
                          setEditedName(
                            e.target.value
                          )
                        }
                        onBlur={() =>
                          renameExecution(
                            execution.id
                          )
                        }
                        onKeyDown={(e) => {

                          if (e.key === "Enter") {

                            renameExecution(
                              execution.id
                            );
                          }
                        }}
                        className="bg-[#081120] border border-[#1E293B] px-3 py-2 rounded-xl outline-none"
                      />

                    ) : (

                      <div
                        onDoubleClick={() => {

                          setEditingId(
                            execution.id
                          );

                          setEditedName(
                            execution.name
                          );
                        }}
                        className="cursor-pointer hover:text-blue-400"
                      >
                        {execution.name}
                      </div>

                    )}

                  </td>


                  {/* TIMESTAMP */}

                  <td className="p-5 text-gray-300">

                    {execution.created_at}

                  </td>


                  {/* TOTAL */}

                  <td className="p-5">

                    {total}

                  </td>


                  {/* PASSED */}

                  <td className="p-5 text-green-400 font-bold">

                    {passed}

                  </td>


                  {/* FAILED */}

                  <td className="p-5 text-red-400 font-bold">

                    {failed}

                  </td>


                  {/* ACTIONS */}

                  <td className="p-5">

                    <button
                      onClick={() =>
                        loadExecution(
                          execution
                        )
                      }
                      className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-xl"
                    >

                      <FolderOpen size={16} />

                      Load

                    </button>

                  </td>

                </tr>

              );
            })}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Executions;