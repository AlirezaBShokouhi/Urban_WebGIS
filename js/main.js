/**
 * Urban Web GIS — Leaflet map, GeoJSON layers, and UI controls.
 * Compatible with GitHub Pages (relative paths, no build step).
 */

(function () {
  "use strict";

  // Initial map extent (Tehran metropolitan area).
  var INITIAL_CENTER = [35.7219, 51.3347];
  var INITIAL_ZOOM = 12;

  var CATEGORIES = {
    hospital: { label: "Hospitals", color: "#ef4444" },
    university: { label: "Universities", color: "#8b5cf6" },
    transport: { label: "Public transportation", color: "#22c55e" }
  };

  var map = L.map("map", {
    zoomControl: true,
    attributionControl: true
  }).setView(INITIAL_CENTER, INITIAL_ZOOM);

  // OpenStreetMap basemap with required OSM + Leaflet attribution.
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors | ' +
      '<a href="https://leafletjs.com">Leaflet</a>'
  }).addTo(map);

  var layerGroups = {
    hospital: L.layerGroup().addTo(map),
    university: L.layerGroup().addTo(map),
    transport: L.layerGroup().addTo(map)
  };

  var statusEl = document.getElementById("data-status");
  var totalEl = document.getElementById("stat-total");
  var activeEl = document.getElementById("stat-active");
  var sidebar = document.getElementById("sidebar");
  var menuToggle = document.getElementById("menu-toggle");

  /**
   * Circle-style marker unique to each thematic category.
   */
  function markerIcon(category) {
    var color = (CATEGORIES[category] || CATEGORIES.transport).color;
    return L.divIcon({
      className: "",
      html: '<div class="marker-pin" style="background:' + color + '"></div>',
      iconSize: [16, 16],
      iconAnchor: [8, 8],
      popupAnchor: [0, -10]
    });
  }

  function popupHtml(props) {
    var cat = CATEGORIES[props.category];
    var label = cat ? cat.label : props.category;
    return (
      '<div class="popup-card">' +
      "<h4>" + (props.name || "Unnamed location") + "</h4>" +
      "<p>" + (props.description || "") + "</p>" +
      '<div class="popup-meta">' +
      label +
      (props.address ? " · " + props.address : "") +
      "</div></div>"
    );
  }

  function updateActiveLayerCount() {
    var count = 0;
    Object.keys(layerGroups).forEach(function (key) {
      if (map.hasLayer(layerGroups[key])) {
        count += 1;
      }
    });
    if (activeEl) {
      activeEl.textContent = String(count);
    }
  }

  function bindLayerToggles() {
    var checks = document.querySelectorAll("[data-layer-toggle]");
    checks.forEach(function (input) {
      input.addEventListener("change", function () {
        var key = input.getAttribute("data-layer-toggle");
        var group = layerGroups[key];
        if (!group) {
          return;
        }
        if (input.checked) {
          map.addLayer(group);
        } else {
          map.removeLayer(group);
        }
        updateActiveLayerCount();
      });
    });
  }

  function resetExtent() {
    map.setView(INITIAL_CENTER, INITIAL_ZOOM);
  }

  document.getElementById("reset-extent").addEventListener("click", resetExtent);

  if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", function () {
      sidebar.classList.toggle("open");
    });
  }

  bindLayerToggles();
  updateActiveLayerCount();

  window.addEventListener("resize", function () {
    map.invalidateSize();
  });

  /**
   * Load sample urban features. Relative path works on GitHub Pages
   * and on a local HTTP server (file:// will fail because of fetch).
   */
  fetch("data/locations.geojson")
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Could not load GeoJSON (" + response.status + ")");
      }
      return response.json();
    })
    .then(function (geojson) {
      var features = geojson.features || [];
      features.forEach(function (feature) {
        var props = feature.properties || {};
        var coords = feature.geometry && feature.geometry.coordinates;
        if (!coords || coords.length < 2) {
          return;
        }
        var category = props.category;
        var group = layerGroups[category];
        if (!group) {
          return;
        }
        var marker = L.marker([coords[1], coords[0]], {
          icon: markerIcon(category),
          title: props.name
        }).bindPopup(popupHtml(props));
        marker.addTo(group);
      });

      if (totalEl) {
        totalEl.textContent = String(features.length);
      }
      if (statusEl) {
        statusEl.textContent = "Loaded " + features.length + " mapped locations.";
        statusEl.classList.remove("error");
      }
    })
    .catch(function (err) {
      if (statusEl) {
        statusEl.textContent =
          "Unable to load spatial data. Serve the folder over HTTP (not file://).";
        statusEl.classList.add("error");
      }
      console.error(err);
    });
})();
