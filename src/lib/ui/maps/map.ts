import type { MapLocation, MarkerLayer, MarkerSpec } from "#lib/services/markers.js";

export type { MapLocation, MarkerLayer, MarkerSpec };

export interface MapProps {
  id?: string;
  height?: number;
  location?: MapLocation;
  zoom?: number;
  minZoom?: number;
  activeLayer?: string;
  markerLayers?: MarkerLayer[];
  marker?: MarkerSpec;
}

export interface MapProvider {
  name: string;
  initializeMap(id: string, location: MapLocation, zoom: number, minZoom: number, activeLayer: string): void;
  destroy(): void;
  addPopupMarkerAndZoom(layer: string, spec: MarkerSpec): Promise<void>;
  moveTo(location: MapLocation, zoom?: number): void;
  addMarker(lat: number, lng: number, popupText: string): Promise<void>;
  populateLayer(markerLayer: MarkerLayer): void;
}
