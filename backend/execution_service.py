import json
import os
from datetime import datetime


EXECUTION_FILE = "executions.json"


def load_history():

    if not os.path.exists(EXECUTION_FILE):

        return []

    with open(
        EXECUTION_FILE,
        "r"
    ) as f:

        return json.load(f)


def save_history(data):

    with open(
        EXECUTION_FILE,
        "w"
    ) as f:

        json.dump(
            data,
            f,
            indent=2
        )


def add_execution(config, dashboard_data):

    history = load_history()

    execution = {

        "id":
        f"exec_{len(history)+1}",

        "name":
        config.get(
            "execution_name",
            f"Execution {len(history)+1}"
        ),

        "created_at":
        datetime.now().strftime(
            "%Y-%m-%d %H:%M:%S"
        ),

        "xml_path":
        config.get("xml_path"),

        "log_path":
        config.get("log_path"),

        "report_path":
        config.get("report_path"),

        "data":
        dashboard_data
    }

    history.insert(0, execution)

    save_history(history)

    return execution


def update_execution_name(
    execution_id,
    new_name
):

    history = load_history()

    for execution in history:

        if execution["id"] == execution_id:

            execution["name"] = new_name

            break

    save_history(history)