"""MANDATE — 国家经营模拟游戏的 Flask 托管入口。

游戏逻辑与 196 国数据全部在前端（`static/js/`），后端只负责返回页面与静态资源，
不落库、不保存对局状态。
"""

import os
from pathlib import Path

from flask import Flask, render_template

BASE_DIR = Path(__file__).resolve().parent
# 运行时目录：本项目不落库，保留统一入口以便部署时挂载可写目录
DATA_DIR = Path(os.environ.get("DATA_DIR", BASE_DIR / "data"))
DATA_DIR.mkdir(parents=True, exist_ok=True)

app = Flask(__name__)


@app.get("/healthz")
def healthz():
    """部署探活接口：不读数据、不校验登录。"""
    return "ok", 200


@app.get("/")
def index():
    return render_template("index.html")


if __name__ == "__main__":
    print("本地调试请用：flask --app app run --port 5055 --host 0.0.0.0")
    print("线上启动：gunicorn app:app")
