<script lang="ts">
  import { AppBar } from "@skeletonlabs/skeleton-svelte";
  import { resolve } from "$app/paths";
  import { currentIsland, currentView } from "#lib/runes.svelte.js";
  import Icon from "../components/Icon.svelte";
  import Separator from "../components/Separator.svelte";
  import InfoSidebar from "./menus/InfoSidebar.svelte";
  import CoastSidebar from "./menus/CoastSidebar.svelte";
  import LayoutMenu from "./menus/LayoutMenu.svelte";
</script>

<AppBar>
  <AppBar.Toolbar class="grid-cols-[auto_1fr_auto]">
    <AppBar.Lead>
      <div class="flex items-center gap-6">
        <InfoSidebar />
        <Separator />
        <Icon type="oileain" height="80"></Icon>
      </div>
    </AppBar.Lead>
    <AppBar.Headline>
      <h1 class="text-2xl">Oileain: Islands of Ireland : {currentView.value}</h1>
      {#if currentIsland.value}
        <!-- eslint-disable-next-line svelte/no-at-html-tags -- island names carry markup from the oileain-api dataset -->
        {@html currentIsland.value.nameHtml}
      {:else}
        <b> Select a marker to explore island...</b>
      {/if}
    </AppBar.Headline>
    <AppBar.Trail>
      <Icon type="home" link={resolve("/")} height="64" tip="Home" view="Home"></Icon>
      <Icon type="explorer" link={resolve("/explorer")} height="64" tip="Explorer" view="Explorer"></Icon>
      <Icon
        type="navigator"
        link={resolve("/navigator/[id]", { id: "Great-Saltee-Island" })}
        height="64"
        tip="Navigator"
        view="Navigator"
      ></Icon>
      <Separator />
      <LayoutMenu />
      <CoastSidebar />
    </AppBar.Trail>
  </AppBar.Toolbar>
</AppBar>
