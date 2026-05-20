import { useEffect, useState } from "react";
import TestcaseDrawer from "../components/TestcaseDrawer";
import { getDashboardData } from "../services/dashboardService";

import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Server,
  Zap,
} from "lucide-react";

const COLORS = ["#22c55e", "#ef4444"];

const trendData = [
  { run: "Run1", tests: 120 },
  { run: "Run2", tests: 180 },
  { run: "Run3", tests: 240 },
  { run: "Run4", tests: 310 },
  { run: "Run5", tests: 342 },
];

const apiData = [
  { api: "API1", time: 1.2 },
  { api: "API2", time: 0.9 },
  { api: "API3", time: 1.8 },
  { api: "API4", time: 1.4 },
  { api: "API5", time: 0.7 },
];

function Dashboard() {

  const [dashboardData, setDashboardData] = useState({

    total: 0,

    passed: 0,

    failed: 0,

    tests: []
  });

  const [selectedTest, setSelectedTest] = useState(null);



  useEffect(() => {

    async function loadDashboard() {

      try {

        const stored =
          localStorage.getItem(
            "selected_execution"
          );

        // OLD EXECUTION

        if (stored) {

          const parsed =
            JSON.parse(stored);

          setDashboardData(parsed);

          return;
        }

        // LIVE DASHBOARD

        const response = await fetch(
          "http://127.0.0.1:8000/dashboard"
        );

        const data = await response.json();

        setDashboardData(data);

      } catch (error) {

        console.error(error);
      }
    }

    loadDashboard();

  }, []);




  const summaryData = [
    {
      name: "Passed",
      value: dashboardData.passed,
    },
    {
      name: "Failed",
      value: dashboardData.failed,
    },
  ];


  return (

    <div className="flex flex-col gap-6">

    


      {/* METRICS */}

      <div className="grid grid-cols-4 gap-5">

        <MetricCard
          title="TOTAL TESTS"
          value={dashboardData.total}
          color="text-blue-500"
          icon={<Activity size={42} />}
        />

        <MetricCard
          title="PASSED"
          value={dashboardData.passed}
          color="text-green-500"
          icon={<CheckCircle2 size={42} />}
        />

        <MetricCard
          title="FAILED"
          value={dashboardData.failed}
          color="text-red-500"
          icon={<AlertTriangle size={42} />}
        />

        <MetricCard
          title="AVG RESPONSE"
          value="412ms"
          color="text-yellow-400"
          icon={<Zap size={42} />}
        />

      </div>


      {/* CHARTS */}

      <div className="grid grid-cols-2 gap-4">

        {/* PIE */}

        <div className="bg-[#111C2D] rounded-3xl p-5 border border-[#1E293B]">

          <div className="flex items-center justify-between mb-5">

            <h2 className="text-2xl font-bold">
              Execution Summary
            </h2>

            <Clock3 className="text-blue-500" />

          </div>

          <ResponsiveContainer width="100%" height={240}>

            <PieChart>

              <Pie
                data={summaryData}
                dataKey="value"
                outerRadius={85}
              >

                {summaryData.map((entry, index) => (

                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />

                ))}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>


        {/* TREND */}

        <div className="bg-[#111C2D] rounded-3xl p-5 border border-[#1E293B]">

          <div className="flex items-center justify-between mb-5">

            <h2 className="text-2xl font-bold">
              Execution Trend
            </h2>

            <Server className="text-blue-500" />

          </div>

          <ResponsiveContainer width="100%" height={240}>

            <LineChart data={trendData}>

              <CartesianGrid stroke="#1E293B" />

              <XAxis dataKey="run" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="tests"
                stroke="#3b82f6"
                strokeWidth={3}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>


      {/* API PERFORMANCE */}

      <div className="bg-[#111C2D] rounded-3xl p-5 border border-[#1E293B]">

        <div className="flex items-center justify-between mb-6">

          <h2 className="text-2xl font-bold">
            API Performance Analytics
          </h2>

          <Activity className="text-blue-500" />

        </div>

        <ResponsiveContainer width="100%" height={240}>

          <BarChart data={apiData}>

            <CartesianGrid stroke="#1E293B" />

            <XAxis dataKey="api" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="time"
              fill="#3b82f6"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>


      {/* RECENT EXECUTIONS */}

      <div className="bg-[#111C2D] rounded-3xl p-5 border border-[#1E293B]">

        <div className="flex items-center justify-between mb-6">

          <h2 className="text-2xl font-bold">
            Recent Executions
          </h2>

        </div>

        <table className="w-full">

          <thead>

            <tr className="border-b border-[#1E293B] text-left">

              <th className="pb-4">
                Testcase
              </th>

              <th className="pb-4">
                Status
              </th>

              <th className="pb-4">
                Execution Time
              </th>

            </tr>

          </thead>

          <tbody>

            {(dashboardData.tests || []).map((item, index) => (

              <tr
                key={index}
                onClick={() =>
                  setSelectedTest(item)
                }
                className="border-b border-[#1E293B] cursor-pointer hover:bg-[#172033]"
              >

                <td className="py-5">
                  {item.name}
                </td>

                <td
                  className={`py-5 font-bold ${
                    item.status === "PASS"
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {item.status}
                </td>

                <td className="py-5">
                  {item.elapsed}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>


      <TestcaseDrawer
        testcase={selectedTest}
        onClose={() =>
          setSelectedTest(null)
        }
      />

    </div>
  );
}


function MetricCard({
  title,
  value,
  color,
  icon
}) {

  return (

    <div className="bg-gradient-to-br from-[#172033] to-[#0f172a] rounded-3xl p-6 border border-[#1E293B]">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-gray-400 text-sm">
            {title}
          </p>

          <h1 className={`text-5xl font-bold mt-4 ${color}`}>
            {value}
          </h1>

        </div>

        <div className={color}>
          {icon}
        </div>

      </div>

    </div>
  );
}

export default Dashboard;