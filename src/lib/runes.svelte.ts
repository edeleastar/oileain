import type { MarkerSpec } from "#lib/services/markers.js";
import type { Island } from "#lib/services/oileain-types.js";

export const markerSelected = $state({ value: null as MarkerSpec | null });
export const currentIsland = $state({ value: null as Island | null });
export const currentView = $state({ value: "Home: " });

export const lightMode = $state({ value: "light" });
export const currentTheme = $state({ value: "oileain" });
export const mapProvider = $state({ value: "leaflet" });
