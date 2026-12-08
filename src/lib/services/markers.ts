export interface MapLocation {
  lat: number;
  lng: number;
}

export interface MarkerSpec {
  id: string;
  title: string;
  location: MapLocation;
}

export interface MarkerLayer {
  title: string;
  markerSpecs: MarkerSpec[];
}
