<script lang="ts">
  interface Row {
    label: string;
    value: string | number;
  }

  let { heading, rows }: { heading: string; rows: Row[] } = $props();
</script>

<h2 class="mt-4 mb-2 text-lg font-semibold">{heading}</h2>
<div class="table-wrap">
  <table class="table">
    <tbody class="[&>tr]:hover:preset-tonal-primary">
      {#each rows as row (row.label)}
        <tr>
          <td class="w-2/5 border-r border-surface-200-800 p-2">{row.label}</td>
          <td class="w-3/5 p-2">{row.value}</td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>
