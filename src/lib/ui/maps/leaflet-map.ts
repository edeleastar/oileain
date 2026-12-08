import type { Control, Layer, LayerGroup, Map as LeafletMap, TileLayer } from "leaflet";
import type { MapLocation, MapProvider, MarkerLayer, MarkerSpec } from "./map";
import { markerSelected } from "#lib/runes.svelte.js";

export class LeafletMapProvider implements MapProvider {
  name = "Leaflet";
  private L!: typeof import("leaflet");
  private imap!: LeafletMap;
  private control!: Control.Layers;
  private readonly overlays: Control.LayersObject = {};

  async initializeMap(id: string, location: MapLocation, zoom: number, minZoom: number, activeLayer: string) {
    this.L = await import("leaflet");

    // leaflet finds its marker images relative to its own css, which does not survive bundling
    this.L.Icon.Default.mergeOptions({ imagePath: "/images/" });
    const baseLayers: Record<string, TileLayer> = {
      Terrain: this.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 17,
        attribution:
          'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)'
      }),
      Satellite: this.L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          attribution:
            "Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community"
        }
      )
    };
    this.imap = this.L.map(id, {
      center: [location.lat, location.lng],
      zoom: zoom,
      minZoom: minZoom,
      layers: [baseLayers[activeLayer]]
    });
    this.control = this.L.control.layers(baseLayers, this.overlays).addTo(this.imap);
  }

  destroy(): void {
    this.imap?.remove();
  }

  async addPopupMarkerAndZoom(layer: string, marker: MarkerSpec) {
    if (this.imap) {
      this.addPopup(layer, marker.title, marker.location);
      this.moveTo(marker.location, 15);
    }
  }

  private addPopup(layerTitle: string, content: string, location: MapLocation) {
    let popupGroup: LayerGroup;
    if (!this.overlays[layerTitle]) {
      popupGroup = this.L.layerGroup([]);
      this.overlays[layerTitle] = popupGroup;
      this.imap.addLayer(popupGroup);
    } else {
      popupGroup = this.overlays[layerTitle] as LayerGroup;
    }
    const popup = this.L.popup({ closeOnClick: false, closeButton: false })
      .setLatLng([location.lat, location.lng])
      .setContent(content);
    popup.addTo(popupGroup);
  }

  async addMarker(lat: number, lng: number, popupText: string) {
    const marker = this.L.marker([lat, lng]).addTo(this.imap);
    const popup = this.L.popup({ autoClose: false, closeOnClick: false });
    popup.setContent(popupText);
    marker.bindPopup(popup);
  }

  moveTo(location: MapLocation, zoom: number = 0) {
    if (zoom == 0) {
      this.imap.flyTo([location.lat, location.lng]);
    } else {
      this.imap.flyTo([location.lat, location.lng], zoom);
    }
  }

  populateLayer(markerLayer: MarkerLayer) {
    const group = this.L.layerGroup([]);
    markerLayer.markerSpecs.forEach((markerSpec) => {
      const marker = this.L.marker([markerSpec.location.lat, markerSpec.location.lng]);
      const popup = this.L.popup({ autoClose: false, closeOnClick: false });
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
    this.addLayer(markerLayer.title, group);
    this.control.addOverlay(group, markerLayer.title);
  }

  private addLayer(title: string, layer: Layer) {
    this.overlays[title] = layer;
    this.imap.addLayer(layer);
  }
}
