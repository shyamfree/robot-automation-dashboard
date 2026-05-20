import os

from parser import parse_robot_xml


ROOT = "/opt/robot-executions/"


def scan_executions():

    executions = []

    if not os.path.exists(ROOT):

        return []

    folders = sorted(
        os.listdir(ROOT),
        reverse=True
    )

    for folder in folders:

        path = os.path.join(
            ROOT,
            folder
        )

        if not os.path.isdir(path):

            continue

        xml_path = os.path.join(
            path,
            "output.xml"
        )

        log_path = os.path.join(
            path,
            "log.html"
        )

        report_path = os.path.join(
            path,
            "report.html"
        )

        if not os.path.exists(xml_path):

            continue

        try:

            tests = parse_robot_xml(
                xml_path
            )

            execution = {

                "id":
                folder,

                "name":
                folder,

                "created_at":
                folder,

                "xml_path":
                xml_path,

                "log_path":
                log_path,

                "report_path":
                report_path,

                "data": {

                    "total":
                    len(tests),

                    "passed":
                    len([
                        t for t in tests
                        if t["status"] == "PASS"
                    ]),

                    "failed":
                    len([
                        t for t in tests
                        if t["status"] == "FAIL"
                    ]),

                    "tests":
                    tests
                }
            }

            executions.append(
                execution
            )

        except Exception as e:

            print(e)

    return executions