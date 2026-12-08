<script lang="ts">
  import type { Island } from "#lib/services/oileain-types.js";
  import CoordinateTable from "./CoordinateTable.svelte";

  let { island }: { island: Island } = $props();
</script>

<section class="w-full p-4 text-center">
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- island names carry markup from the oileain-api dataset -->
  <h1 class="mb-4 text-2xl font-bold">{@html island.name}</h1>
  <CoordinateTable
    heading="GPS-compatible"
    rows={[
      { label: "Latitude", value: island.coordinates.geo.lat },
      { label: "Longitude", value: island.coordinates.geo.long }
    ]}
  />
</section>
