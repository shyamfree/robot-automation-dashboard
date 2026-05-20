from execution_scanner import (
    scan_executions
)

from execution_service import (
    add_execution,
    load_history,
    update_execution_name
)

from parser import parse_robot_xml

from config_service import (
    load_config,
    save_config
)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse


app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/config")
def update_config(config: dict):

    save_config(config)

    xml_path = config.get("xml_path")

    tests = parse_robot_xml(xml_path)

    dashboard_data = {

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

    execution = add_execution(
        config,
        dashboard_data
    )

    return {
        "message": "Configuration Saved",
        "execution": execution,
        "dashboard": dashboard_data
    }


@app.get("/config")
def get_config():

    return load_config()


@app.get("/dashboard")
def dashboard_data():

    try:

        executions = scan_executions()

        if not executions:

            return {

                "total": 0,

                "passed": 0,

                "failed": 0,

                "tests": []
            }

        latest_execution = executions[0]

        tests = latest_execution["data"]["tests"]

        return {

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

    except Exception as e:

        return {

            "error":
            str(e),

            "total": 0,

            "passed": 0,

            "failed": 0,

            "tests": []
        }

@app.get("/executions")
def execution_history():

    return scan_executions()

@app.put("/executions/{execution_id}")
def rename_execution(
    execution_id: str,
    payload: dict
):

    update_execution_name(
        execution_id,
        payload["name"]
    )

    return {
        "message":
        "Execution updated"
    }


@app.get("/report-html")
def report_html():

    config = load_config()

    return FileResponse(
        config["report_path"]
    )


@app.get("/log-html")
def log_html():

    config = load_config()

    return FileResponse(
        config["log_path"]
    )