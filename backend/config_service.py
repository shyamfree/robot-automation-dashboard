import json


CONFIG_FILE = "runtime_config.json"


def load_config():

    with open(CONFIG_FILE, "r") as f:
        return json.load(f)


def save_config(data):

    with open(CONFIG_FILE, "w") as f:
        json.dump(data, f, indent=4)