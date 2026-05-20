export async function getDashboardData() {

  const response = await fetch(
    "http://127.0.0.1:8000/dashboard"
  );

  if (!response.ok) {

    throw new Error(
      "Failed to fetch dashboard data"
    );
  }

  const data = await response.json();

  return {
    total: data.total || 0,
    passed: data.passed || 0,
    failed: data.failed || 0,
    tests: data.tests || [],
  };
}