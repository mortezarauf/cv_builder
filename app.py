"""
Pro CV Builder — Open-Source Python Edition (app.py)
Author: Morteza Rauf (مرتضی رئوف)
یک رزومه‌ساز کامل دوزبانه (فارسی / انگلیسی) با ۱۲ قالب استاندارد A4 و US Letter
"""

import json
import os
import re
import secrets
from datetime import datetime, timezone
from pathlib import Path
from flask import Flask, jsonify, render_template, request

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "saved_resumes"
DATA_DIR.mkdir(parents=True, exist_ok=True)

app = Flask(__name__, static_folder="static", template_folder="templates")
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024  # 10 MB max upload


@app.get("/")
def index():
    """صفحه اصلی رابط کاربری رزومه‌ساز"""
    return render_template("index.html", app_version="1.0.3-opensource")


@app.get("/api/health")
def health_check():
    """بررسی وضعیت سلامت سرویس"""
    return jsonify({"status": "ok", "service": "Pro CV Builder Python", "templates": 12})


@app.post("/api/resumes")
def save_resume():
    """ذخیره نسخه JSON رزومه و ایجاد شناسه یکتا برای اشتراک‌گذاری"""
    payload = request.get_json(silent=True)
    if not isinstance(payload, dict) or not isinstance(payload.get("data"), dict):
        return jsonify({"ok": False, "error": "Invalid JSON payload"}), 400

    resume_id = secrets.token_hex(8)
    record = {
        "id": resume_id,
        "updated_at": datetime.now(timezone.utc).isoformat(),
        "data": payload["data"],
    }

    target_file = DATA_DIR / f"{resume_id}.json"
    target_file.write_text(json.dumps(record, ensure_ascii=False, indent=2), encoding="utf-8")
    return jsonify({"ok": True, "id": resume_id})


@app.get("/api/resumes/<resume_id>")
def load_resume(resume_id: str):
    """بازیابی رزومه ذخیره‌شده با شناسه ۱۶ کاراکتری"""
    if not re.fullmatch(r"[a-f0-9]{16}", resume_id):
        return jsonify({"ok": False, "error": "Invalid resume ID format"}), 400

    target_file = DATA_DIR / f"{resume_id}.json"
    if not target_file.is_file():
        return jsonify({"ok": False, "error": "Resume not found"}), 404

    record = json.loads(target_file.read_text(encoding="utf-8"))
    return jsonify({"ok": True, "data": record.get("data", {})})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    print(f"🚀 Pro CV Builder running at http://127.0.0.1:{port}")
    app.run(host="0.0.0.0", port=port, debug=True)