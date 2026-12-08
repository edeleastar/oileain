<script lang="ts">
  import Map from "#lib/ui/maps/Map.svelte";
  import { currentView } from "#lib/runes.svelte.js";
  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();
  currentView.value = "Home";
</script>

<Map height={85} markerLayers={data.markerLayers} />
