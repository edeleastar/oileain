<script lang="ts">
  import { onMount } from "svelte";
  import { goto } from "$app/navigation";
  import { resolve } from "$app/paths";
  import LeafletMap from "#lib/ui/LeafletMap.svelte";
  import { currentIsland, currentView, markerSelected } from "#lib/runes.svelte.js";

  import type { PageProps } from "./$types";
  import type { MarkerSpec } from "#lib/services/markers.js";
  import IslandDescription from "#lib/ui/IslandDescription.svelte";

  let { data }: PageProps = $props();
  let mapTerrain: LeafletMap;
  let mapSat: LeafletMap;
  let mapContext: LeafletMap;
  currentView.value = "Navigator";

  async function zoomTo(marker: MarkerSpec) {
    await mapTerrain?.addPopupMarkerAndZoom("selected", marker);
    await mapSat?.moveTo(marker.location, 14);
    await mapContext?.moveTo(marker.location, 10);
  }

  $effect(() => {
    if (markerSelected.value) {
      currentIsland.value = data.island;
      zoomTo(markerSelected.value);
      goto(resolve("/navigator/[id]", { id: markerSelected.value.id }), { replaceState: true });
    }
  });

  onMount(async () => {
    currentIsland.value = data.island;
    await zoomTo(data.marker);
  });
</script>

<div class="grid grid-cols-2 gap-4">
  <div class="m-2 flex flex-col">
    <div class="m-2 overflow-hidden rounded-lg border">
      <LeafletMap id="terrain" height={40} bind:this={mapTerrain} zoom={14} />
    </div>
    <div class="overflow-y-auto" style="height: 40vh">
      <div class="flex min-h-full items-center justify-center">
        <IslandDescription island={data.island} />
      </div>
    </div>
  </div>
  <div class="m-2 flex flex-col">
    <div class="m-2 overflow-hidden rounded-lg border">
      <LeafletMap id="sat" activeLayer="Satellite" height={40} bind:this={mapSat} zoom={14} />
    </div>
    <div class="m-2 overflow-hidden rounded-lg border">
      <LeafletMap id="context" height={40} markerLayers={data.markerLayers} bind:this={mapContext} zoom={12} />
    </div>
  </div>
</div>
