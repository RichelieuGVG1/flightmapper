"""Локальный FlightMapper: python server.py  ->  http://localhost:8000
Данные хранятся в data.json рядом со скриптом. Нужен только Python 3.8+."""
import csv, io, json, os, sys, urllib.request, webbrowser
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

BASE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(BASE, "data.json")
UI = os.path.join(BASE, "ui.json")  # ширины панелей/столбцов, ключ карты
FILES = {"/api/data": DATA, "/api/ui": UI}
AIRPORTS = os.path.join(BASE, "airports.json")
SRC = "https://raw.githubusercontent.com/jpatokal/openflights/master/data/airports.dat"
ARGS = [a for a in sys.argv[1:] if a.isdigit()]
PORT = int(ARGS[0]) if ARGS else 8000
OPEN_BROWSER = "--no-browser" not in sys.argv


def ensure_airports():
    """Один раз скачивает базу аэропортов OpenFlights и кладет компактный airports.json."""
    if os.path.exists(AIRPORTS):
        return
    print("Downloading the airport database (once)...")
    raw = urllib.request.urlopen(SRC, timeout=60).read().decode("utf-8", "replace")
    out = []
    for r in csv.reader(io.StringIO(raw)):
        if len(r) < 8 or len(r[4]) != 3 or r[4] == "\\N":
            continue
        try:
            out.append([r[4], r[1], r[2], r[3], round(float(r[6]), 4), round(float(r[7]), 4)])
        except ValueError:
            pass
    with open(AIRPORTS, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False)
    print(f"Done: {len(out)} airports")


COUNTRIES = os.path.join(BASE, "countries-level0.csv")
COUNTRIES_SRC = "https://cdn.maptiler.com/data/countries/administrative-level-0.csv"


def ensure_countries():
    """Один раз скачивает список стран и территорий MapTiler (для подсветки посещенных стран)."""
    if os.path.exists(COUNTRIES):
        return
    try:
        print("Downloading the country list (once)...")
        data = urllib.request.urlopen(COUNTRIES_SRC, timeout=60).read()
        with open(COUNTRIES, "wb") as f:
            f.write(data)
    except Exception as e:
        print("Could not download the country list, country highlighting will be off:", e)


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=BASE, **kw)

    def log_message(self, *a):
        pass

    def end_headers(self):
        # браузер не кэширует файлы: после обновления сразу видна новая версия
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _json(self, body, code=200):
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path in FILES:
            p = FILES[self.path]
            body = open(p, "rb").read() if os.path.exists(p) else b"{}"
            return self._json(body)
        return super().do_GET()

    def do_POST(self):
        if self.path not in FILES:
            return self.send_error(404)
        body = self.rfile.read(int(self.headers.get("Content-Length", 0)))
        try:
            json.loads(body)
        except ValueError:
            return self._json(b'{"ok":false}', 400)
        p = FILES[self.path]
        if p == DATA and os.path.exists(DATA):  # резервная копия предыдущего сохранения
            import shutil
            shutil.copyfile(DATA, os.path.join(BASE, "data.backup.json"))
        with open(p + ".tmp", "wb") as f:
            f.write(body)
        os.replace(p + ".tmp", p)
        self._json(b'{"ok":true}')


if __name__ == "__main__":
    ensure_airports()
    ensure_countries()
    url = f"http://localhost:{PORT}"
    print(f"Running at {url}   (Ctrl+C to stop)")
    if OPEN_BROWSER:
        try:
            webbrowser.open(url)
        except Exception:
            pass
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
