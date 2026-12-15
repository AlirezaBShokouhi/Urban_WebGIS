# Urban Web GIS

A professional, responsive Web GIS dashboard for urban spatial analysis. The application displays hospitals, universities, and public transportation stations on an interactive OpenStreetMap basemap using Leaflet.js.

Sample features are stored as GeoJSON and loaded in the browser with `fetch()`. The project is static HTML, CSS, and JavaScript, so it runs without Node.js and is compatible with GitHub Pages.

## Technologies

- HTML5, CSS3, and vanilla JavaScript
- [Leaflet.js](https://leafletjs.com/) 1.9.4 (CDN)
- OpenStreetMap raster tiles
- GeoJSON (`data/locations.geojson`)

No npm packages or build tools are required.

## Project structure

```
Urban_WebGIS/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── data/
    └── locations.geojson
```

## Run locally with Python’s HTTP server

Do not open `index.html` as a `file://` URL. The GeoJSON file is loaded with `fetch()`, which requires HTTP.

From the project root (`Urban_WebGIS/`):

**Python 3**

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in a browser.

**Python 2** (if needed)

```bash
python -m SimpleHTTPServer 8000
```

## GitHub Pages

Because all asset paths are relative (`css/styles.css`, `js/main.js`, `data/locations.geojson`), the site can be published from this folder as a GitHub Pages project site or repository root. Enable Pages in the repository settings and select the branch that contains `index.html`.

## Map features

- Zoom and pan on the Leaflet map
- Three thematic layers with distinct marker colors
- Popups with name, category, description, and address
- Sidebar layer visibility toggles
- Map legend
- Reset map extent button
- Statistics for mapped locations and active layers
- OpenStreetMap and Leaflet attribution
