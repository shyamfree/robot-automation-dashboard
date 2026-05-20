
import Logs from "../pages/Logs";
import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Dashboard from "../pages/Dashboard";
import Executions from "../pages/Executions";
import Failures from "../pages/Failures";
import Analytics from "../pages/Analytics";
import Reports from "../pages/Reports";
import Settings from "../pages/Settings";
import Testcases from "../pages/Testcases";

function AppRoutes() {
	  return (
		      <Routes>

		        <Route
		          path="/"
		          element={
				            <MainLayout>
				              <Dashboard />
				            </MainLayout>
				          }
		        />

		        <Route
		          path="/executions"
		          element={
				            <MainLayout>
				              <Executions />
				            </MainLayout>
				          }
		        />

		        <Route
		          path="/testcases"
		          element={
				            <MainLayout>
				              <Testcases />
				            </MainLayout>
				          }
		        />

		        <Route
		          path="/failures"
		          element={
				            <MainLayout>
				              <Failures />
				            </MainLayout>
				          }
		        />

		        <Route
		          path="/analytics"
		          element={
				            <MainLayout>
				              <Analytics />
				            </MainLayout>
				          }
		        />

		        <Route
		          path="/reports"
		          element={
				            <MainLayout>
				              <Reports />
				            </MainLayout>
				          }
		        />
<Route
  path="/logs"
  element={
    <MainLayout>
      <Logs />
    </MainLayout>
  }
/>
		        <Route
		          path="/settings"
		          element={
				            <MainLayout>
				              <Settings />
				            </MainLayout>
				          }
		        />

		      </Routes>
		    );
}

export default AppRoutes;
