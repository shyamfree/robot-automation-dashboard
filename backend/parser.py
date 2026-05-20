import re
import json
import xml.etree.ElementTree as ET
from urllib.parse import urlparse


HTTP_METHODS = [
    "POST",
    "GET",
    "PUT",
    "DELETE",
    "PATCH",
    "OPTIONS"
]


FAILURE_WORDS = [

    "fail",
    "error",
    "exception",
    "traceback"
]


VALIDATION_WORDS = [

    "assert",
    "should",
    "validate",
    "expected"
]


REQUEST_WORDS = [

    "request",
    "payload",
    "headers",
    "body",
    "post",
    "put",
    "get",
    "delete"
]


RESPONSE_WORDS = [

    "response",
    "status",
    "response ["
]


def clean(text):

    if not text:
        return ""

    return (
        text
        .replace("&lt;", "<")
        .replace("&gt;", ">")
        .replace("\\x3c", "<")
        .replace("\\", "")
        .strip()
    )


def safe_json_parse(text):

    if not text:
        return {}

    try:
        return json.loads(text)

    except:

        try:
            return eval(text)

        except:
            return text


def detect_log_type(text):

    lower = text.lower()

    if any(
        word in lower
        for word in FAILURE_WORDS
    ):

        return "failure"

    if any(
        word in lower
        for word in VALIDATION_WORDS
    ):

        return "validation"

    if any(
        word in lower
        for word in RESPONSE_WORDS
    ):

        return "response"

    if any(
        word in lower
        for word in REQUEST_WORDS
    ):

        return "request"

    return "log"


def extract_method(text):

    upper = text.upper()

    for method in HTTP_METHODS:

        if method in upper:
            return method

    return "ACTION"


def extract_endpoint(text):

    patterns = [

        r"path_url=(.*?)(\sheaders=|\sbody=|$)",

        r"url=(.*?)(\spath_url=|\sheaders=|\sbody=|$)",

        r"(https?://[^\s]+)"
    ]

    for pattern in patterns:

        match = re.search(
            pattern,
            text,
            re.DOTALL
        )

        if match:

            return match.group(1).strip()

    return ""


def extract_headers(text):

    match = re.search(
        r"headers=(\{.*?\})(\sbody=|$)",
        text,
        re.DOTALL
    )

    if not match:
        return {}

    headers_text = match.group(1)

    return safe_json_parse(
        headers_text
    )


def extract_body(text):

    patterns = [

        r"body=(\{.*\})",

        r"Request Payload:\s*(\{.*\})",

        r"Response Payload:\s*(\{.*\})"
    ]

    for pattern in patterns:

        match = re.search(
            pattern,
            text,
            re.DOTALL
        )

        if match:

            body_text = match.group(1)

            return safe_json_parse(
                body_text
            )

    return {}


def extract_status_code(text):

    patterns = [

        r"status=(\d+)",

        r"status: (\d+)",

        r"Response \[(\d+)\]"
    ]

    for pattern in patterns:

        match = re.search(
            pattern,
            text,
            re.IGNORECASE
        )

        if match:
            return match.group(1)

    return ""


def simplify_endpoint(endpoint):

    try:

        parsed = urlparse(endpoint)

        path = parsed.path.strip("/")

        parts = path.split("/")

        if len(parts) >= 2:

            return "/".join(parts[-2:])

        return path

    except:

        return endpoint


def generate_api_name(method, endpoint):

    short_endpoint = simplify_endpoint(
        endpoint
    )

    if short_endpoint:

        return f"{method} {short_endpoint}"

    return method


def is_request_message(text):

    upper = text.upper()

    for method in HTTP_METHODS:

        if f"{method} REQUEST" in upper:

            return True

    return False


def is_response_message(text):

    upper = text.upper()

    for method in HTTP_METHODS:

        if f"{method} RESPONSE" in upper:

            return True

    return False


def parse_robot_xml(path):

    tree = ET.parse(path)

    root = tree.getroot()

    flows = []

    tests = root.findall(".//test")

    for test in tests:

        flow = {

            "name":
            test.attrib.get("name", ""),

            "description":
            "",

            "status":
            "PASS",

            "elapsed":
            "",

            "api_count":
            0,

            "pass_count":
            0,

            "fail_count":
            0,

            "apis":
            [],

            "logs":
            []
        }

        status_tag = test.find("status")

        if status_tag is not None:

            flow["status"] = status_tag.attrib.get(
                "status",
                "PASS"
            )

            flow["elapsed"] = status_tag.attrib.get(
                "elapsed",
                ""
            )

        doc_tag = test.find("doc")

        if doc_tag is not None:

            flow["description"] = clean(
                "".join(
                    doc_tag.itertext()
                )
            )

        messages = []

        for msg in test.iter("msg"):

            text = clean(msg.text)

            if text:

                messages.append(text)

                flow["logs"].append({

                    "type":
                    detect_log_type(text),

                    "message":
                    text
                })

        current_tc = ""

        i = 0

        while i < len(messages):

            current = messages[i]

            tc_match = re.search(
                r"(TC\d+)",
                current,
                re.IGNORECASE
            )

            if tc_match:

                current_tc = tc_match.group(1)

            if is_request_message(current):

                method = extract_method(
                    current
                )

                endpoint = extract_endpoint(
                    current
                )

                api = {

                    "tc_id":
                    current_tc,

                    "name":
                    generate_api_name(
                        method,
                        endpoint
                    ),

                    "method":
                    method,

                    "endpoint":
                    endpoint,

                    "status":
                    flow["status"],

                    "status_code":
                    "",

                    "request_headers":
                    extract_headers(current),

                    "request_body":
                    extract_body(current),

                    "response_headers":
                    {},

                    "response_body":
                    {},

                    "validations":
                    [],

                    "messages":
                    []
                }

                response_text = ""

                j = i + 1

                while j < len(messages):

                    next_msg = messages[j]

                    lower = next_msg.lower()

                    if is_request_message(next_msg):

                        break

                    if next_msg.strip():

                        api["messages"].append(
                            next_msg.strip()
                        )

                    if is_response_message(next_msg):

                        response_text = next_msg

                    validation_words = [

                        "validate",

                        "verify",

                        "assert",

                        "expected",

                        "should"
                    ]

                    if any(

                        word in lower

                        for word in validation_words
                    ):

                        api["validations"].append(
                            next_msg
                        )

                    j += 1

                if len(api["messages"]) == 0:

                    api["messages"] = [
                        current
                    ]

                api["status_code"] = extract_status_code(
                    response_text
                )

                api["response_headers"] = extract_headers(
                    response_text
                )

                api["response_body"] = extract_body(
                    response_text
                )

                flow["apis"].append(api)

            i += 1

        flow["api_count"] = len(
            flow["apis"]
        )

        flow["pass_count"] = len([
            a for a in flow["apis"]
            if a["status"] == "PASS"
        ])

        flow["fail_count"] = len([
            a for a in flow["apis"]
            if a["status"] == "FAIL"
        ])

        flows.append(flow)

    return flows