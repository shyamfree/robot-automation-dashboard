import re


def clean(value):

    if not value:
        return ""

    return (
        value
        .replace("*", "")
        .replace("&lt;", "<")
        .replace("&gt;", ">")
        .replace("\\x3c", "<")
        .replace("\\", "")
        .strip()
    )


def extract_strings(content):

    matches = re.findall(
        r'window\.output\["strings"\]\s*=\s*window\.output\["strings"\]\.concat\(\[(.*?)\]\);',
        content,
        re.DOTALL
    )

    all_strings = []

    for block in matches:

        strings = re.findall(
            r'"(.*?)"',
            block,
            re.DOTALL
        )

        all_strings.extend(strings)

    return all_strings


def parse_robot_log(path):

    with open(path, "r", encoding="utf-8") as f:
        html = f.read()

    strings = extract_strings(html)

    testcases = []

    current = None

    for item in strings:

        text = clean(item)

        # NEW TESTCASE

        if text.startswith("TC_"):

            if current:
                testcases.append(current)

            current = {
                "name": text.replace("_", " "),
                "status": "PASS",
                "request": [],
                "response": [],
                "validations": [],
                "failures": [],
                "response_time": ""
            }

        if not current:
            continue

        lower = text.lower()

        # REQUESTS

        if (
            "headers" in lower
            or "params" in lower
            or "authorization" in lower
        ):

            current["request"].append(text)

        # RESPONSES

        if (
            "response [" in lower
            or "responsecode" in lower
            or "responsemessage" in lower
        ):

            current["response"].append(text)

        # VALIDATIONS

        if (
            "validate" in lower
        ):

            current["validations"].append(text)

        # RESPONSE TIME

        if (
            "response_time =" in lower
        ):

            current["response_time"] = text

        # FAILURES

        if (
            "500" in lower
            or "fail" in lower
            or "exception" in lower
            or "error" in lower
        ):

            current["status"] = "FAIL"

            current["failures"].append(text)

    if current:
        testcases.append(current)

    return testcases