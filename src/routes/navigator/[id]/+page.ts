import { oileainService } from "#lib/services/oileain-service.js";
import { generateMarkerSpec } from "#lib/services/oileain-utils.js";
import { error } from "@sveltejs/kit";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ params, fetch }) => {
  await oileainService.getCoasts(fetch);
  const island = await oileainService.getIslandById(params.id, fetch);
  if (!island) error(404, `No island known as ${params.id}`);
  return {
    island,
    marker: generateMarkerSpec(island),
    markerLayers: oileainService.markerLayers
  };
};
