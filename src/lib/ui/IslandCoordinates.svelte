<script lang="ts">
  import type { Island } from "#lib/services/oileain-types.js";
  import CoordinateTable from "./CoordinateTable.svelte";

  let { island }: { island: Island } = $props();

  const grids = $derived([
    {
      heading: "GPS-compatible",
      rows: [
        { label: "Latitude", value: island.coordinates.geo.lat },
        { label: "Longitude", value: island.coordinates.geo.long }
      ]
    },
    {
      heading: "Transverse Mercator",
      rows: [
        { label: "Eastings", value: island.coordinates.tmcGrid.eastings },
        { label: "Northings", value: island.coordinates.tmcGrid.northings }
      ]
    },
    {
      heading: "Full Irish Grid",
      rows: [
        { label: "Eastings", value: island.coordinates.fullIrishGrid.eastings },
        { label: "Northings", value: island.coordinates.fullIrishGrid.northings }
      ]
    },
    {
      heading: "Irish Grid",
      rows: [
        { label: "Sheet", value: island.coordinates.irishGrid.sheet },
        { label: "Eastings", value: island.coordinates.irishGrid.eastings },
        { label: "Northings", value: island.coordinates.irishGrid.northings }
      ]
    }
  ]);
</script>

<section class="w-full p-4 text-center">
  {#each grids as grid (grid.heading)}
    <CoordinateTable heading={grid.heading} rows={grid.rows} />
  {/each}
</section>
