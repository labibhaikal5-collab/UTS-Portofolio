from pathlib import Path
import json
from flask import Flask, render_template

app = Flask(__name__)
BASE_DIR = Path(__file__).resolve().parent
DATA_FILE = BASE_DIR / "data.json"


def load_portfolio_data():
    with open(DATA_FILE, "r", encoding="utf-8") as file:
        return json.load(file)


@app.route("/")
def beranda():
    data = load_portfolio_data()
    return render_template("index.html", data=data)


if __name__ == "__main__":
    app.run(debug=True)