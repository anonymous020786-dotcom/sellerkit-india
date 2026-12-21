"""Run the browser checks against dist in a fresh Chrome profile."""
import html
import json
import re
import shutil
import subprocess
import sys
import threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from tempfile import TemporaryDirectory

root = Path(__file__).resolve().parents[1]
browser = sys.argv[1] if len(sys.argv)>1 else next(
    (p for name in ("chrome", "google-chrome", "chromium") if (p := shutil.which(name))),
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
)

class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args):
        super().__init__(*args, directory=str(root / "dist"))

    def do_GET(self):
        if self.path != "/__test":
            return super().do_GET()
        body = (root / "scripts/browser.html").read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args):
        pass

with ThreadingHTTPServer(("127.0.0.1",0),Handler) as server, TemporaryDirectory(ignore_cleanup_errors=True) as profile:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    output = subprocess.check_output([
        browser,"--headless","--disable-gpu","--no-first-run",
        "--user-data-dir="+profile,"--virtual-time-budget=110000","--dump-dom",
        f"http://127.0.0.1:{server.server_port}/__test",
    ],timeout=100)
    server.shutdown()
match = re.search(r'<body>(\{.*\})</body>',output.decode("utf8"),re.S)
assert match,"Chrome did not finish the browser checks"
results = json.loads(html.unescape(match[1]))
assert not results["problems"],results["problems"]
assert results["checked"] == 69
print("All 69 routes passed mobile browser checks.")
