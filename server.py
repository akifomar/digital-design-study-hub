#!/usr/bin/env python3
"""
Localhost server for Digital Design Study Hub (2026CSAE101).
Bound strictly to 127.0.0.1. Zero external dependencies.
- Serves static app files from this folder
- Serves local course files from ~/Documents/College/2026CSAE101_DigitalDesign at /files/
- GET/POST /api/progress persists progress to data/progress.json
- GET /api/files returns indexed local course files
- POST /api/open opens an allowlisted local course file in its default macOS app
"""
from __future__ import annotations

import json
import mimetypes
import os
import subprocess
import sys
import urllib.parse
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

APP_DIR = Path(__file__).resolve().parent
COLLEGE_DIR = Path.home() / "Documents" / "College" / "2026CSAE101_DigitalDesign"
DATA_DIR = APP_DIR / "data"
PROGRESS_FILE = DATA_DIR / "progress.json"
HOST = "127.0.0.1"
PORT = int(os.environ.get("DD_STUDY_PORT", "8765"))

ALLOWED_EXTS = {".pdf", ".pptx", ".ppt", ".docx", ".doc", ".txt", ".png", ".jpg"}


def safe_college_path(rel_path: str) -> Path | None:
    if not COLLEGE_DIR.exists():
        return None
    cleaned = urllib.parse.unquote(rel_path).lstrip("/")
    if "\x00" in cleaned:
        return None
    try:
        candidate = (COLLEGE_DIR / cleaned).resolve()
        root = COLLEGE_DIR.resolve()
        if candidate == root or root not in candidate.parents:
            return None
        if not candidate.is_file() or candidate.suffix.lower() not in ALLOWED_EXTS:
            return None
        return candidate
    except (OSError, ValueError):
        return None


def index_college_files() -> list[dict]:
    if not COLLEGE_DIR.exists():
        return []
    out: list[dict] = []
    root = COLLEGE_DIR.resolve()
    for path in sorted(root.rglob("*")):
        if not path.is_file() or path.name.startswith("."):
            continue
        if path.suffix.lower() not in ALLOWED_EXTS:
            continue
        rel = path.relative_to(root).as_posix()
        parts = rel.split("/")
        folder = "/".join(parts[:-1]) if len(parts) > 1 else "Root"
        stat = path.stat()
        out.append({
            "name": path.name,
            "rel": rel,
            "folder": folder,
            "ext": path.suffix.lower().lstrip("."),
            "size": stat.st_size,
            "url": "/files/" + urllib.parse.quote(rel),
        })
    return out


class StudyHubHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(APP_DIR), **kwargs)

    def log_message(self, fmt: str, *args) -> None:
        # Keep terminal quiet and never crash if stderr pipe closes
        if "/api/progress" not in (args[0] if args else ""):
            try:
                sys.stderr.write(f"[study-hub] {fmt % args}\n")
            except OSError:
                pass

    def _send_json(self, payload: object, status: int = 200) -> None:
        raw = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def _read_json_body(self) -> dict | None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            return None
        if length < 0 or length > 2_000_000:
            return None
        raw = self.rfile.read(length) if length else b"{}"
        try:
            data = json.loads(raw.decode("utf-8"))
            return data if isinstance(data, dict) else None
        except (UnicodeDecodeError, json.JSONDecodeError):
            return None

    def _check_origin(self) -> bool:
        origin = self.headers.get("Origin")
        if not origin:
            return True
        parsed = urllib.parse.urlparse(origin)
        return parsed.hostname in ("127.0.0.1", "localhost")

    def do_GET(self) -> None:
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        if path == "/api/health":
            self._send_json({
                "ok": True,
                "collegeDirExists": COLLEGE_DIR.exists(),
                "collegeDir": str(COLLEGE_DIR),
            })
            return

        if path == "/api/files":
            self._send_json({
                "root": str(COLLEGE_DIR),
                "exists": COLLEGE_DIR.exists(),
                "files": index_college_files(),
            })
            return

        if path == "/api/progress":
            if PROGRESS_FILE.exists():
                try:
                    data = json.loads(PROGRESS_FILE.read_text(encoding="utf-8"))
                    self._send_json({"ok": True, "progress": data})
                    return
                except (OSError, json.JSONDecodeError):
                    pass
            self._send_json({"ok": True, "progress": None})
            return

        if path.startswith("/files/"):
            rel = path[len("/files/"):]
            target = safe_college_path(rel)
            if not target:
                self._send_json({"error": "File not found or not allowed"}, status=404)
                return
            mime, _ = mimetypes.guess_type(target.name)
            if target.suffix.lower() == ".pptx":
                mime = "application/vnd.openxmlformats-officedocument.presentationml.presentation"
            elif target.suffix.lower() == ".docx":
                mime = "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            elif not mime:
                mime = "application/octet-stream"
            data = target.read_bytes()
            self.send_response(HTTPStatus.OK)
            self.send_header("Content-Type", mime)
            self.send_header("Content-Length", str(len(data)))
            disp = "inline" if target.suffix.lower() in (".pdf", ".png", ".jpg", ".txt") else "attachment"
            self.send_header("Content-Disposition", f'{disp}; filename="{target.name}"')
            self.send_header("Cache-Control", "no-cache")
            self.end_headers()
            self.wfile.write(data)
            return

        # Prevent serving server-side progress file directly via static path if requested
        if path.startswith("/data/"):
            self._send_json({"error": "Forbidden"}, status=403)
            return

        # Disable stale caching for rapid edits
        return super().do_GET()

    def end_headers(self) -> None:
        if self.path.endswith((".js", ".css", ".html")) or self.path == "/":
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def do_POST(self) -> None:
        if not self._check_origin():
            self._send_json({"error": "Cross-origin request rejected"}, status=403)
            return

        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/progress":
            body = self._read_json_body()
            if body is None:
                self._send_json({"error": "Invalid JSON body"}, status=400)
                return
            DATA_DIR.mkdir(parents=True, exist_ok=True)
            tmp = PROGRESS_FILE.with_suffix(".tmp")
            tmp.write_text(json.dumps(body, indent=2), encoding="utf-8")
            tmp.replace(PROGRESS_FILE)
            self._send_json({"ok": True})
            return

        if parsed.path == "/api/open":
            body = self._read_json_body()
            if not body or not isinstance(body.get("rel"), str):
                self._send_json({"error": "Missing rel path"}, status=400)
                return
            target = safe_college_path(body["rel"])
            if not target:
                self._send_json({"error": "File not found or not allowed"}, status=404)
                return
            try:
                if sys.platform == "darwin":
                    subprocess.Popen(["open", str(target)])
                elif sys.platform.startswith("linux"):
                    subprocess.Popen(["xdg-open", str(target)])
                else:
                    os.startfile(str(target))  # type: ignore[attr-defined]
                self._send_json({"ok": True, "opened": target.name})
            except OSError as exc:
                self._send_json({"error": str(exc)}, status=500)
            return

        self._send_json({"error": "Unknown endpoint"}, status=404)


def main() -> None:
    server = ThreadingHTTPServer((HOST, PORT), StudyHubHandler)
    url = f"http://{HOST}:{PORT}"
    print("=" * 56)
    print("  Digital Design Study Hub (2026CSAE101)")
    print(f"  Running at: {url}")
    print(f"  Course files: {COLLEGE_DIR} ({'OK' if COLLEGE_DIR.exists() else 'NOT FOUND'})")
    print(f"  Progress backup: {PROGRESS_FILE}")
    print("  Press Ctrl+C to stop.")
    print("=" * 56)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
