# SG Population Atlas

SG Population Atlas is a map-first Singapore civic-data visualizer built with Next.js, React, Tailwind CSS, MapLibre GL JS, and Recharts.

It enriches Master Plan 2019 subzone boundaries with Census 2020 population, ethnic composition, land-use context, hawker-centre access, and optional OneMap transport accessibility metrics. The frontend loads only static files from `public/data`.

## Required Datasets

Place these files in `data/raw/`:

```text
data/raw/master-plan-2019-subzone.geojson
data/raw/resident-population-age-sex-2020.csv
data/raw/resident-population-ethnic-sex-2020.csv
data/raw/master-plan-2019-land-use.geojson
data/raw/hawker-centres.geojson
```

The current workspace files came from:

```text
/Users/hari/Downloads/MasterPlan2019SubzoneBoundaryNoSeaGEOJSON.geojson
/Users/hari/Downloads/ResidentPopulationbyPlanningAreaSubzoneofResidenceAgeGroupandSexCensusofPopulation2020.csv
/Users/hari/Downloads/ResidentPopulationbyPlanningAreaSubzoneofResidenceEthnicGroupandSexCensusofPopulation2020.csv
/Users/hari/Downloads/MasterPlan2019LandUselayer.geojson
/Users/hari/Downloads/HawkerCentresGEOJSON.geojson
```

## Install

```bash
npm install
```

## Python Setup

```bash
pip install pandas geopandas shapely requests
```

GeoPandas and Shapely are needed for the land-use overlay, centroid calculation, and hawker-centre distance metrics. If geospatial installation fails, the script will explain the missing dependency; install the packages above and rerun.

## OneMap Transport Access

OneMap transport preprocessing is optional. To include MRT/LRT and bus-stop access, set:

```bash
export ONEMAP_TOKEN="your-token"
```

Then run preprocessing. If `ONEMAP_TOKEN` is not set, the script skips OneMap gracefully and writes these fields as `null`:

```text
nearest_mrt_m
mrt_stations_1000m
bus_stops_500m
bus_stops_1000m
```

No OneMap calls are made by the frontend.

## Preprocess Data

```bash
python scripts/process_population.py
```

The script:

- prints detected CSV headers and GeoJSON properties
- normalizes join keys with uppercase, trimming, and repeated-space collapse
- joins age/sex and ethnic/sex Census data by planning area + subzone
- calculates population shares, ethnic shares, and diversity index
- intersects Master Plan land-use polygons with subzones to calculate land-use shares
- calculates hawker centre counts and nearest hawker distance
- optionally queries OneMap nearby transport during preprocessing
- writes valid JSON with missing values as `null`
- exports:

```text
public/data/sg-subzone-enriched.geojson
public/data/sg-subzone-population.geojson
```

`sg-subzone-population.geojson` is kept as a compatibility copy.

## Run Locally

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Frontend Features

- Choropleth metric toggles for population, ethnic share, land-use share, amenity score, and access gap score
- Dynamic legend with “No data”
- Hover tooltip and selected-subzone inspector
- Age breakdown, sex split, ethnic profile, and urban context panel
- Compare subzones mode with side-by-side metrics
- Thicker subzone boundaries, stronger hover/selected outlines, planning area labels, high-zoom subzone labels, and subtle landmark labels

## Deploy To Vercel

1. Push the repository to GitHub.
2. Import it in Vercel.
3. If this app is inside a larger repo, set the Vercel project root to `sg-pop-density`.
4. Build with:

```bash
npm run build
```

5. Commit `public/data/sg-subzone-enriched.geojson` or run preprocessing before deployment.

## Notes

- No backend is required for v1.
- The map uses MapLibre GL JS with CARTO dark raster tiles, so no Mapbox token is needed.
- Missing values render as “No data”.
