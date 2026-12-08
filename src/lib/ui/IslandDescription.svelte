<script lang="ts">
  import type { Island } from "#lib/services/oileain-types.js";

  let { island }: { island: Island } = $props();
</script>

<section class="section prose rounded-lg border dark:prose-invert">
  <div class="m-4">
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- island prose is html authored in the oileain-api dataset -->
    {@html island.description}
  </div>
</section>
