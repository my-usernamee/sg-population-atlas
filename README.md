# SG Population Atlas

SG Population Atlas is a map-first civic-data web app for exploring Singapore's resident population patterns by subzone and GRC/SMC.

It combines Census 2020 population data, URA Master Plan 2019 boundaries, land-use polygons, hawker-centre locations, electoral boundaries, and cached OneMap transport access into a static GeoJSON-powered Next.js app.

The goal is simple: make Singapore's population density, age structure, ethnic group profile, land-use context, and amenity access easier to inspect on a polished interactive map.

## What The App Shows

- Population density and total population
- Youth, working-age, and elderly population shares
- Ethnic group shares and ethnic diversity index
- Residential, commercial, industrial, park/open-space, transport/utilities, and education/civic/health land-use shares
- Hawker centre counts and hawker access per 100k residents
- Bus stop and MRT/LRT access using cached OneMap preprocessing results
- Subzone mode and GRC/SMC mode
- Side-by-side comparison for two areas in the same mode

## Stack Flow

```text
Raw datasets in data/raw
        |
        v
Python preprocessing script
scripts/process_population.py
        |
        v
Static enriched GeoJSON files
public/data/*.geojson
        |
        v
Next.js frontend
src/app + src/components
        |
        v
MapLibre choropleth + Recharts panels
```

There is no backend for v1. The frontend only loads static files from `public/data`.

## Tech Stack

- Next.js and React for the web app
- Tailwind CSS for styling
- MapLibre GL JS for the interactive map
- Recharts for compact charts in the inspector and comparison views
- Python, pandas, GeoPandas, Shapely, and requests for preprocessing
- OneMap transport data is fetched only during preprocessing and cached locally

## Project Structure

```text
sg-pop-density/
├── data/
│   ├── raw/
│   └── cache/
├── public/
│   └── data/
├── scripts/
│   └── process_population.py
├── src/
│   ├── app/
│   ├── components/
│   └── lib/
├── package.json
└── README.md
```

## Folder Guide

`data/raw/`

Local source datasets live here. These files are not committed because they can be large and may need to be replaced or regenerated.

`data/cache/`

Cached preprocessing outputs, especially OneMap transport point data. This avoids repeatedly calling OneMap while developing.

`public/data/`

Static GeoJSON files used by the frontend. These are committed so the deployed site can run without a backend.

`scripts/process_population.py`

The main preprocessing pipeline. It reads raw datasets, normalizes names, joins census data, calculates land-use shares, counts amenities, estimates GRC/SMC metrics, and exports frontend-ready GeoJSON.

`src/app/`

Next.js app entry points, global CSS, layout, and the main page.

`src/components/`

Reusable UI and map components:

- `MapView.jsx` renders the MapLibre map, boundaries, labels, hover tooltip, and selected outlines.
- `TopBar.jsx` contains the title, search, mode, category, and metric controls.
- `Sidebar.jsx` shows selected-area population, age, ethnic group, land-use, and amenity details.
- `Legend.jsx` shows the active choropleth scale.
- `CompareTray.jsx` and `CompareDrawer.jsx` power the comparison workflow.
- `MetricToggle.jsx` contains the dropdown selectors.

`src/lib/`

Small shared helpers for color scales, metric definitions, and formatting numbers/percentages.

## Required Raw Files

Place these files in `data/raw/` before running preprocessing:

```text
master-plan-2019-subzone.geojson
resident-population-age-sex-2020.csv
resident-population-ethnic-sex-2020.csv
master-plan-2019-land-use.geojson
hawker-centres.geojson
electoral-boundary-2025.geojson
```

Optional local transport files are not required for v1 because transport access is fetched from OneMap during preprocessing and cached:

```text
mrt-stations.geojson
bus-stops.geojson
```

## OneMap Token

Set one of these environment variables before preprocessing:

```bash
export ONEMAP_TOKEN="your-token"
```

The script also supports:

```text
ONEMAP_API_TOKEN
ONEMAP_ACCESS_TOKEN
ONEMAP_API_KEY
```

Do not commit `.env.local` or any token file.

## Install

```bash
npm install
```

## Python Setup

```bash
pip install pandas geopandas shapely requests
```

## Preprocess Data

```bash
python scripts/process_population.py
```

Expected outputs:

```text
public/data/sg-subzone-enriched.geojson
public/data/sg-subzone-population.geojson
public/data/sg-electoral-2025-enriched.geojson
```

The script prints detected columns, join success rates, unmatched subzones, land-use coverage, transport coverage, and output paths.

## Run Locally

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Deploy To Vercel

1. Push this repo to GitHub.
2. Import the GitHub repo in Vercel.
3. Use the default Next.js build settings.
4. Build command:

```bash
npm run build
```

5. Output is handled by Next.js automatically.

Because `public/data/*.geojson` is committed, Vercel can serve the atlas without running the Python preprocessing step during deployment.

## Notes

- GRC/SMC metrics are estimates from area-weighted overlay of 2020 census subzones onto 2025 electoral boundaries.
- Missing values render as `No data`.
- The map uses MapLibre and CARTO dark tiles, so no Mapbox token is needed.
- The frontend never calls OneMap.
