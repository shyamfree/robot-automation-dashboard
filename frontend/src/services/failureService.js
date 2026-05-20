export async function getFailures() {

    const response = await fetch(
        "http://127.0.0.1:8000/testcases"
    );

    const data = await response.json();

    return data.filter(
        (test) => test.status === "FAIL"
    );
}