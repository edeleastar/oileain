# Oileain

A map of the islands of Ireland, built with [SvelteKit](https://svelte.dev/docs/kit/introduction), [Skeleton](https://www.skeleton.dev/), [Leaflet](https://leafletjs.com/) and [MapLibre](https://maplibre.org/).

- <https://oileain.netlify.app>

The island details are derived from the book [Oileain](http://www.oileain.org/) by David Walsh, used with permission. The data is served as static json from [oileain-model-2](https://github.com/edeleastar/oileain-model-2) - there is no server and no database.

## Running it

```bash
npm install
npm run dev
```

```bash
npm run check    # svelte-check
npm run lint     # prettier --check && eslint
npm run format   # prettier --write
npm run build
```

All three gates are silent on every branch below, and CI runs them on every push.

## The lab

This repository is the case study for lab 24 of SETU's _Web Application Development_ module. It is built in eleven steps, and the history is linear with one commit per step, so `git diff 05-appbar-structure..06-poi-route` is exactly the sixth step of the lab.

Each step has a branch and a numeric tag.

| Step                             | Branch                     | Tag  | Deployment                                      |
| -------------------------------- | -------------------------- | ---- | ----------------------------------------------- |
| 01 Create App + Skeleton Install | `01-skeleton-install`      | `01` | -                                               |
| 02 Leaflet Component             | `02-leaflet-component`     | `02` | -                                               |
| 03 Oileain Data Model            | `03-data-model`            | `03` | <https://oileain-oliean-data-model.netlify.app> |
| 04 Iconography                   | `04-iconography`           | `04` | -                                               |
| 05 AppBar Structure              | `05-appbar-structure`      | `05` | <https://oileain-app-bar-structure.netlify.app> |
| 06 POI Route                     | `06-poi-route`             | `06` | <https://oileain-poi-route.netlify.app>         |
| 07 Explorer Route                | `07-explorer-route`        | `07` | <https://oileain-exporer-route.netlify.app>     |
| 08 Navigator Route               | `08-navigator-route`       | `08` | <https://oileain-navigator-route.netlify.app>   |
| 09 Sidebars                      | `09-sidebars`              | `09` | <https://oileain-sidebars.netlify.app>          |
| 10 Themes                        | `10-themes`                | `10` | <https://oileain-themes.netlify.app>            |
| 11 Map Providers                 | `11-map-providers`, `main` | `11` | <https://oileain.netlify.app>                   |

## Layout

| Path                |                                                                                  |
| ------------------- | -------------------------------------------------------------------------------- |
| `src/lib/services`  | the island data model, the converters, and the caching service over the json API |
| `src/lib/ui/maps`   | the `MapProvider` contract and its Leaflet and MapLibre implementations          |
| `src/lib/ui/appbar` | the app bar, the shell, and the sidebars and menus it carries                    |
| `src/lib/ui/themes` | the icon catalogue, the theme service, and the Oileain theme                     |
| `src/lib/docs`      | prose rendered by the info sidebar                                               |
| `src/routes`        | `/`, `/explorer`, `/poi/[id]` and `/navigator/[id]`                              |

The architecture is explored in more depth at <https://deepwiki.com/edeleastar/oileain-refresh/>.
