<script lang="ts">
  import Icon from "#lib/ui/components/Icon.svelte";
  import Sidebar from "#lib/ui/components/Sidebar.svelte";
  import { marked } from "marked";
  import about from "#lib/docs/about.md?raw";

  const htmlContent = marked(about);
</script>

{#snippet menuSelector()}
  <div title="Oileain Info" class="rounded-lg p-2 hover:preset-tonal-secondary dark:hover:preset-tonal-tertiary">
    <Icon type="info" height="40" />
  </div>
{/snippet}

{#snippet sidebarContent()}
  <header class="flex justify-between">
    <h2 class="h2">Oileain</h2>
  </header>
  <article>
    <div class="prose dark:prose-invert">
      <!-- eslint-disable-next-line svelte/no-at-html-tags -- about.md is our own content, not user input -->
      {@html htmlContent}
    </div>
  </article>
{/snippet}

<Sidebar {menuSelector} {sidebarContent} />
