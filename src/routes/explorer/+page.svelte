<script lang="ts">
  import { currentIsland, currentView, markerSelected } from "#lib/runes.svelte.js";
  import { oileainService } from "#lib/services/oileain-service.js";
  import { generateMarkerSpec } from "#lib/services/oileain-utils.js";
  import IslandDescription from "#lib/ui/IslandDescription.svelte";
  import IslandLatLng from "#lib/ui/IslandLatLng.svelte";
  import LeafletMap from "#lib/ui/LeafletMap.svelte";
  import type { PageProps } from "./$types";
  let { data }: PageProps = $props();
  let mapDetail: LeafletMap;

  currentView.value = "Explorer";

  $effect(() => {
    if (markerSelected.value) {
      oileainService.getIslandById(markerSelected.value.id).then((result) => {
        if (!result) return;
        currentIsland.value = result;
        mapDetail?.addPopupMarkerAndZoom("selected", generateMarkerSpec(result));
      });
    }
  });
</script>

<div class="grid grid-cols-2 gap-4">
  <div class="m-2 flex flex-col">
    <div class="m-2 overflow-hidden rounded-lg border">
      <LeafletMap id="map-main" zoom={7} height={40} markerLayers={data.markerLayers} />
    </div>
    <div class="overflow-y-auto" style="height: 40vh">
      <div class="flex min-h-full items-center justify-center">
        {#if currentIsland.value}
          <IslandLatLng island={currentIsland.value} />
        {/if}
      </div>
    </div>
  </div>
  <div class="m-2 flex flex-col">
    <div class="m-2 overflow-hidden rounded-lg border">
      <LeafletMap id="map-secondary" height={40} activeLayer="Satellite" bind:this={mapDetail} />
    </div>
    <div class="overflow-y-auto" style="height: 40vh">
      <div class="flex min-h-full items-center justify-center">
        {#if currentIsland.value}
          <IslandDescription island={currentIsland.value} />
        {/if}
      </div>
    </div>
  </div>
</div>
