<script lang="ts">
  import "leaflet/dist/leaflet.css";
  import { onMount } from "svelte";
  import type { Control, Layer, LayerGroup, Map as LeafletMap, TileLayer } from "leaflet";
  import type { MapLocation, MarkerLayer, MarkerSpec } from "#lib/services/markers.js";
  import { markerSelected } from "#lib/runes.svelte.js";

  let {
    id = "home-map-id",
    height = 80,
    location = { lat: 53.2734, lng: -7.7783203 } as MapLocation,
    zoom = 8,
    minZoom = 7,
    activeLayer = "Terrain",
    markerLayers = [] as MarkerLayer[],
    marker = {
      id: "",
      title: "",
      location: { lat: 53.2734, lng: -7.7783203 }
    } as MarkerSpec
  } = $props();

  let imap: LeafletMap;
  let control: Control.Layers;
  const overlays: Control.LayersObject = {};
  let baseLayers: Record<string, TileLayer> = {};
  let L: typeof import("leaflet");

  onMount(async () => {
    L = await import("leaflet");

    // leaflet finds its marker images relative to its own css, which does not survive bundling
    L.Icon.Default.mergeOptions({ imagePath: "/images/" });
    baseLayers = {
      Terrain: L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 17,
        attribution:
          'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)'
      }),
      Satellite: L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          attribution:
            "Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community"
        }
      )
    };
    imap = L.map(id, {
      center: [location.lat, location.lng],
      zoom: zoom,
      minZoom: minZoom,
      layers: [baseLayers[activeLayer]]
    });
    control = L.control.layers(baseLayers, overlays).addTo(imap);
    if (marker.id) {
      await addPopupMarkerAndZoom("default", marker);
    }
    markerLayers.forEach((markerLayer) => {
      populateLayer(markerLayer);
    });
  });

  export async function addPopupMarkerAndZoom(layer: string, marker: MarkerSpec) {
    if (imap) {
      addPopup(layer, marker.title, marker.location);
      moveTo(marker.location, 15);
    }
  }

  function addPopup(layerTitle: string, content: string, location: MapLocation) {
    let popupGroup: LayerGroup;
    if (!overlays[layerTitle]) {
      popupGroup = L.layerGroup([]);
      overlays[layerTitle] = popupGroup;
      imap.addLayer(popupGroup);
    } else {
      popupGroup = overlays[layerTitle] as LayerGroup;
    }
    const popup = L.popup({ closeOnClick: false, closeButton: false })
      .setLatLng([location.lat, location.lng])
      .setContent(content);
    popup.addTo(popupGroup);
  }

  export function addMarker(lat: number, lng: number, popupText: string) {
    const marker = L.marker([lat, lng]).addTo(imap);
    const popup = L.popup({ autoClose: false, closeOnClick: false });
    popup.setContent(popupText);
    marker.bindPopup(popup);
  }

  export function moveTo(location: MapLocation, zoom: number = 0) {
    if (zoom == 0) {
      imap.flyTo([location.lat, location.lng]);
    } else {
      imap.flyTo([location.lat, location.lng], zoom);
    }
  }

  export function populateLayer(markerLayer: MarkerLayer) {
    const group = L.layerGroup([]);
    markerLayer.markerSpecs.forEach((markerSpec) => {
      const marker = L.marker([markerSpec.location.lat, markerSpec.location.lng]);
      const popup = L.popup({ autoClose: false, closeOnClick: false });
      popup.setContent(
        `<a href='/poi/${encodeURI(markerSpec.id)}'>${markerSpec.title} <small>(click for details)</small></a>`
      );
      marker.bindPopup(popup);
      marker.bindTooltip(markerSpec.title);
      marker.addTo(group);
      marker.on("popupopen", () => {
        markerSelected.value = markerSpec;
      });
    });
    addLayer(markerLayer.title, group);
    control.addOverlay(group, markerLayer.title);
  }

  function addLayer(title: string, layer: Layer) {
    overlays[title] = layer;
    imap.addLayer(layer);
  }
</script>

<!-- isolate: leaflet's panes and controls go up to z-index 1000; keep them out of the page's stacking order -->
<div class="isolate" {id} style="height: {height}vh"></div>
