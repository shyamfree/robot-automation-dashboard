export async function getLogAnalysis() {

    const response = await fetch(
        "http://127.0.0.1:8000/robot-log-tests"
    );

    return await response.json();
}