#!/usr/bin/env python3
"""Portfolio static + contact form backend server (zero external dependencies)."""

from __future__ import annotations

import argparse
import json
import os
import re
import smtplib
import sqlite3
import sys
from datetime import datetime, timezone
from email.message import EmailMessage
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any

ROOT_DIR = Path(__file__).resolve().parent
DATA_DIR = ROOT_DIR / "data"
DB_PATH = DATA_DIR / "messages.db"
JSONL_PATH = DATA_DIR / "messages.jsonl"
ENV_PATH = ROOT_DIR / ".env"

EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]{2,}$")


def load_dotenv(path: Path, override: bool = False) -> None:
    if not path.exists():
        return
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, val = line.split("=", 1)
        k = key.strip()
        v = val.strip().strip('"').strip("'")
        if override:
            os.environ[k] = v
        else:
            os.environ.setdefault(k, v)


def init_storage() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                message TEXT NOT NULL,
                emailed INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL,
                user_agent TEXT DEFAULT ''
            )
            """
        )
        conn.commit()


def save_message(name: str, email: str, message: str, emailed: bool, user_agent: str) -> dict[str, Any]:
    init_storage()
    created_at = datetime.now(timezone.utc).isoformat()
    with sqlite3.connect(DB_PATH) as conn:
        cur = conn.execute(
            "INSERT INTO messages (name, email, message, emailed, created_at, user_agent) VALUES (?, ?, ?, ?, ?, ?)",
            (name, email, message, 1 if emailed else 0, created_at, user_agent[:300]),
        )
        msg_id = cur.lastrowid
        conn.commit()

    record = {
        "id": msg_id,
        "name": name,
        "email": email,
        "message": message,
        "emailed": emailed,
        "created_at": created_at,
    }
    with JSONL_PATH.open("a", encoding="utf-8") as fp:
        fp.write(json.dumps(record, ensure_ascii=False) + "\n")
    return record


def try_send_email(name: str, sender_email: str, message_text: str) -> bool:
    load_dotenv(ENV_PATH, override=True)
    smtp_user = os.environ.get("SMTP_USER", "").strip()
    smtp_pass = os.environ.get("SMTP_PASS", "").strip().replace(" ", "")
    smtp_host = os.environ.get("SMTP_HOST", "smtp.gmail.com").strip()
    smtp_port = int(os.environ.get("SMTP_PORT", "465"))
    to_email = os.environ.get("CONTACT_TO", "Krishnabarnwal484@gmail.com").strip()

    if not smtp_user or not smtp_pass:
        return False

    msg = EmailMessage()
    msg["Subject"] = f"Portfolio enquiry from {name}"
    msg["From"] = smtp_user
    msg["To"] = to_email
    msg["Reply-To"] = sender_email
    msg.set_content(
        f"New portfolio message\n\n"
        f"Name: {name}\n"
        f"Email: {sender_email}\n\n"
        f"Message:\n{message_text}\n"
    )

    with smtplib.SMTP_SSL(smtp_host, smtp_port, timeout=12) as server:
        server.login(smtp_user, smtp_pass)
        server.send_message(msg)
    return True


class PortfolioHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args: Any, **kwargs: Any) -> None:
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def send_json(self, status: int, payload: dict[str, Any]) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:
        if self.path == "/api/health":
            self.send_json(HTTPStatus.OK, {"ok": True})
            return
        super().do_GET()

    def do_POST(self) -> None:
        if self.path != "/api/contact":
            self.send_json(HTTPStatus.NOT_FOUND, {"ok": False, "error": "Not found"})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self.send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "Invalid Content-Length"})
            return

        if length <= 0 or length > 32768:
            self.send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "Request body size out of range"})
            return

        try:
            raw = self.rfile.read(length).decode("utf-8")
            data = json.loads(raw)
        except Exception:
            self.send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "Invalid JSON payload"})
            return

        name = str(data.get("name", "")).strip()
        email = str(data.get("email", "")).strip()
        message = str(data.get("message", "")).strip()

        errors: dict[str, str] = {}
        if not name:
            errors["name"] = "Please tell me your name."
        elif len(name) > 120:
            errors["name"] = "Name must be 120 characters or fewer."

        if not email:
            errors["email"] = "An email address is required."
        elif not EMAIL_RE.match(email) or len(email) > 200:
            errors["email"] = "That does not look like a valid email address."

        if not message:
            errors["message"] = "Please add a short message."
        elif len(message) > 5000:
            errors["message"] = "Message must be 5000 characters or fewer."

        if errors:
            self.send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "errors": errors})
            return

        emailed = False
        try:
            emailed = try_send_email(name, email, message)
        except Exception as exc:
            print(f"[contact] SMTP send skipped/failed: {exc}", file=sys.stderr)

        user_agent = self.headers.get("User-Agent", "")
        record = save_message(name, email, message, emailed, user_agent)
        self.send_json(
            HTTPStatus.OK,
            {
                "ok": True,
                "id": record["id"],
                "emailed": emailed,
                "created_at": record["created_at"],
            },
        )


def list_messages() -> None:
    if not DB_PATH.exists():
        print("No messages saved yet.")
        return
    with sqlite3.connect(DB_PATH) as conn:
        rows = conn.execute(
            "SELECT id, created_at, name, email, emailed, message FROM messages ORDER BY id DESC"
        ).fetchall()
    if not rows:
        print("No messages saved yet.")
        return
    for row in rows:
        msg_id, created_at, name, email, emailed, body = row
        status = "emailed" if emailed else "saved locally"
        print(f"#{msg_id} [{created_at}] ({status}) {name} <{email}>:\n  {body}\n")


def main() -> None:
    load_dotenv(ENV_PATH)
    parser = argparse.ArgumentParser(description="Run Krishna portfolio server with contact backend")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=int(os.environ.get("PORT", "8000")))
    parser.add_argument("--list", action="store_true", help="List saved contact messages and exit")
    args = parser.parse_args()

    if args.list:
        list_messages()
        return

    init_storage()
    server = ThreadingHTTPServer((args.host, args.port), PortfolioHandler)
    print(f"Serving portfolio + /api/contact at http://{args.host}:{args.port}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down...")
        server.server_close()


if __name__ == "__main__":
    main()
