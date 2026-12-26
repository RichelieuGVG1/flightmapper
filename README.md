# FlightMapper Local

A small map of my own flights that runs on my computer. I add flights to a table, and the app draws them as arcs on a map or a globe, counts kilometers and estimates how long I've spent in the air. Everything stays in one JSON file next to the code, so there's no account and no cloud database.

The look is borrowed from [flightmapper.io](https://flightmapper.io). This is an independent hobby project and has nothing to do with that service.

## What it does

The main page shows the finished map. You can switch between a flat Mercator map and a globe, filter by year, and hover over a route or an airport to see the dates, airlines and distance. Countries you've flown to can be shaded, and the shared borders between two visited countries get a line in a contrasting gray.

The editor is where the data lives. It has the flight table on the left and a 3D preview of the map on the right.

- Airports are entered by IATA code, city or name, with suggestions as you type. Date and airline are optional, and a flight without a date can still be assigned to a year.
- Every flight is its own arc. Grab one with the mouse and pull it: the top of the arc follows the cursor and goes higher the further you drag. Double-click to reset it. Two flights between the same airports start slightly apart, so they don't sit on top of each other.
- Rows can be dragged into any order, or sorted by date. The order is saved.
- Panel and column widths, the map key, the language and the sort order are saved on their own as soon as you change them. Flights are saved with the Save button or Cmd+S.

Statistics are shown per year or for all years: number of flights, total kilometers, estimated time in the air, airports, airlines and countries. Home airports and the home country are not counted (see below).

The interface is in English by default. Russian and Polish are also included, and you can switch at the bottom of the editor's left panel.

## How the numbers are calculated

Distance is the great circle distance between the two airports.

Flight time is a rough estimate. The app picks a typical aircraft for the distance (regional below 800 km, A320 class up to 3000 km, then long-haul types) and uses an average speed for it. It adds 8% to the distance because real routes aren't straight, 30 minutes for taxi, takeoff and landing, and a 5% headwind or tailwind on flights longer than 1500 km depending on direction. Warsaw to New York comes out at about 9 h 40 min, and the way back at about 8 h 50 min.

Each airport and each country counts once per period, however many times you've been there.

## Requirements

- Python 3.8 or newer. Nothing else needs to be installed.
- An internet connection for the map itself.
- A free API key from [MapTiler](https://cloud.maptiler.com) (Account, then API keys). The app asks for it on first start.

## Running it

```
python3 server.py
```

Then open http://localhost:8000 (it should open by itself). On a Mac you can also double-click `Запустить FlightMapper.command`, which starts the server in a Terminal window and opens the editor in Safari.

On the first start the server downloads two reference files: the airport list from [OpenFlights](https://openflights.org/data) (`airports.json`) and the list of countries and territories from MapTiler (`countries-level0.csv`). After that they're reused.

To stop the server, close the Terminal window or press Ctrl+C.

## Your data

| File | What's in it |
|---|---|
| `data.json` | flights, arc shapes, colors and map settings |
| `data.backup.json` | the previous version of `data.json`, made on every save |
| `ui.json` | language, API key, panel widths and other view settings |

All three are in `.gitignore`. Please don't commit them, because `ui.json` contains your API key.

Flights can also be imported and exported as CSV with the columns `date, from, to, airline, year`.

## Home airports

`home_airports.json` lists the airports that aren't counted in the statistics (right now all airports in Poland) and how many countries to subtract from the country count (`homeCountries`). Edit it and reload the page.

## Files

| File | Purpose |
|---|---|
| `server.py` | tiny local web server, reads and writes the JSON files |
| `index.html` | the final map |
| `editor.html` | the flight table and map editor |
| `common.js` | shared code: maps, statistics, translations |
| `style.css` | styles |
| `vendor/` | MapLibre GL and deck.gl, kept locally so updates don't break anything |
| `icon.svg`, `favicon.ico` | app icon |

## Credits

Maps are rendered with [MapLibre GL JS](https://maplibre.org) (BSD 3-Clause) and the arcs with [deck.gl](https://deck.gl) (MIT). Their license texts are in `vendor/`. Base map and country borders come from [MapTiler](https://www.maptiler.com) and OpenStreetMap contributors, and airport data from [OpenFlights](https://openflights.org/data) (Open Database License).

## License

MIT, see `LICENSE`.
