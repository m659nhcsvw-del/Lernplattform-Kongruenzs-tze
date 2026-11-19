#!/usr/bin/env python3
"""Hilfsserver nur fürs Bauen der verschleierten dist/-Version (nicht Teil der Plattform).
GET  dient Dateien aus dem Projektordner sowie dem Obfuscator-Bundle in werkzeuge/_obf/.
POST /save?path=<relativer Pfad unter dist/> speichert den Body als Datei (für die Browser-Werkzeugkette)."""
import http.server, os, pathlib, urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
DIST.mkdir(exist_ok=True)

class H(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=str(ROOT), **kw)

    def do_POST(self):
        u = urllib.parse.urlparse(self.path)
        if u.path != "/save":
            self.send_response(404); self.end_headers(); return
        qs = urllib.parse.parse_qs(u.query)
        rel = qs.get("path", [""])[0]
        if not rel or ".." in rel.split("/"):
            self.send_response(400); self.end_headers(); return
        n = int(self.headers.get("Content-Length", "0"))
        data = self.rfile.read(n)
        out = DIST / rel
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(data)
        self.send_response(200); self.send_header("Content-Length", "0"); self.end_headers()

    def log_message(self, fmt, *args):
        pass

if __name__ == "__main__":
    http.server.ThreadingHTTPServer(("127.0.0.1", 8766), H).serve_forever()
