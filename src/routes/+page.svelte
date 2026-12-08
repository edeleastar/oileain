<script lang="ts">
  import LeafletMap from "#lib/ui/LeafletMap.svelte";
  import { currentView } from "#lib/runes.svelte.js";
  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();
  currentView.value = "Home";
</script>

<LeafletMap height={85} markerLayers={data.markerLayers} />
