import { useEffect, useState } from "react";

import {
  ChevronRight,
  ChevronDown,
  FileText
} from "lucide-react";


function Logs() {

  const [tests, setTests] = useState([]);

  const [expanded, setExpanded] = useState({});


  useEffect(() => {

    loadExecution();

  }, []);


  function loadExecution() {

    try {

      const stored = localStorage.getItem(
        "selected_execution"
      );

      if (!stored) return;

      const execution = JSON.parse(stored);

      setTests(
        execution.tests || []
      );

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


function getColor(type, text) {

  const lower =
    text.toLowerCase().trim();


  // VARIABLES

  if (

    lower.startsWith("${") ||

    lower.includes("set suite variable") ||

    lower.includes("set test variable")

  ) {

    return {

      text: "text-purple-400",

      border: "border-purple-500"
    };
  }


  // REQUESTS

  if (

    lower.startsWith("post request") ||

    lower.startsWith("get request") ||

    lower.startsWith("put request") ||

    lower.startsWith("delete request") ||

    lower.startsWith("request payload") ||

    lower.startsWith("custom headers") ||

    lower.startsWith("headers")

  ) {

    return {

      text: "text-orange-400",

      border: "border-orange-500"
    };
  }


  // FAILED RESPONSES

  if (

    lower.startsWith("post response") ||

    lower.startsWith("get response") ||

    lower.startsWith("put response") ||

    lower.startsWith("delete response")

  ) {

    if (

      lower.includes("status=4") ||

      lower.includes("status=5") ||

      lower.includes("<response [4") ||

      lower.includes("<response [5")

    ) {

      return {

        text: "text-red-400",

        border: "border-red-500"
      };
    }

    return {

      text: "text-green-400",

      border: "border-green-500"
    };
  }


  // RESPONSE OBJECTS

  if (

    lower.startsWith("${response}") ||

    lower.startsWith("<response")

  ) {

    if (

      lower.includes("[4") ||

      lower.includes("[5")

    ) {

      return {

        text: "text-red-400",

        border: "border-red-500"
      };
    }

    return {

      text: "text-green-400",

      border: "border-green-500"
    };
  }


  // WARNINGS

  if (

    lower.startsWith("warning") ||

    lower.includes("insecurerequestwarning")

  ) {

    return {

      text: "text-yellow-400",

      border: "border-yellow-500"
    };
  }


  // ACTUAL FAILURES

  if (

    lower.startsWith("fail") ||

    lower.startsWith("error") ||

    lower.startsWith("exception") ||

    lower.startsWith("traceback")

  ) {

    return {

      text: "text-red-400",

      border: "border-red-500"
    };
  }


  // DEFAULT

  return {

    text: "text-white",

    border: "border-[#1E293B]"
  };
}


  return (

    <div className="h-[calc(100vh-80px)] overflow-y-auto bg-[#081120] p-6">

      <h1 className="text-3xl font-bold mb-8">

        Execution Logs

      </h1>


      <div className="flex flex-col gap-4">

        {(tests || []).map((test, index) => (

          <div
            key={index}
            className="bg-[#111C2D] border border-[#1E293B] rounded-2xl overflow-hidden"
          >

            {/* HEADER */}

            <div
              onClick={() =>
                toggle(index)
              }
              className="flex items-center gap-4 p-5 cursor-pointer hover:bg-[#1E293B]"
            >

              {
                expanded[index]

                  ? <ChevronDown size={20} />

                  : <ChevronRight size={20} />
              }

              <FileText
                size={18}
                className="text-cyan-400"
              />

              <div className="flex-1">

                <div className="font-bold text-lg">

                  {test.name}

                </div>

                <div className="text-sm text-gray-400 mt-1">

                  {test.elapsed}

                </div>

              </div>


              <div
                className={`font-bold ${
                  test.status === "PASS"
                    ? "text-green-500"
                    : "text-red-500"
                }`}
              >

                {test.status}

              </div>

            </div>


            {/* LOGS */}

            {expanded[index] && (

              <div className="border-t border-[#1E293B] bg-[#0B1220] p-5">

                <div className="flex flex-col gap-3">

                  {(test.logs || []).map((log, logIndex) => (

                    <div
                      key={logIndex}
                      className={`bg-[#111C2D]
border-l-4
${getColor(
  log.type,
  log.message
).border}
rounded-xl
p-4
font-mono
text-sm
whitespace-pre-wrap
break-words
leading-7
${getColor(
  log.type,
  log.message
).text}`}
                    >

                      {log.message}

                    </div>

                  ))}

                </div>

              </div>

            )}

          </div>

        ))}

      </div>

    </div>
  );
}

export default Logs;