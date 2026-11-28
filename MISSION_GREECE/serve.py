"""Serve the bundled production build without npm or Internet."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from pathlib import Path
import webbrowser
root=Path(__file__).resolve().parent/'dist'
print('MISSION GREECE: http://localhost:4173 — Ctrl+C to stop')
webbrowser.open('http://localhost:4173')
ThreadingHTTPServer(('127.0.0.1',4173),partial(SimpleHTTPRequestHandler,directory=str(root))).serve_forever()
