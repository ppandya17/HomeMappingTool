# HomeFinderMap — Setup Guide

An interactive map app that helps you find the best areas to buy a home near NYC by overlaying transit accessibility and school quality data.

## Prerequisites

- Node.js 18+
- A free Mapbox access token

## Getting a Mapbox Token

1. Go to [https://account.mapbox.com/auth/signup/](https://account.mapbox.com/auth/signup/) and create a free account
2. Once logged in, go to [https://account.mapbox.com/access-tokens/](https://account.mapbox.com/access-tokens/)
3. Copy your default public token (starts with `pk.`)

## Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Create your environment file
cp .env.local.example .env.local

# 3. Edit .env.local and paste your Mapbox token
#    NEXT_PUBLIC_MAPBOX_TOKEN=pk.your_token_here

# 4. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Map Layers

### Transit Zone (Blue)
A 60-minute public transit isochrone from Midtown Manhattan (42nd St & 6th Ave). The blue shaded area shows everywhere reachable within 60 minutes by public transit. Data comes from the Mapbox Isochrone API.

### School Districts (Color-coded)
Northern NJ school districts, color-coded by rating:
- **Green (8–10):** Excellent districts (e.g., Millburn, Summit, Chatham)
- **Yellow (6–7):** Good districts (e.g., West Orange, Cranford, Nutley)
- **Orange (4–5):** Average districts (e.g., Rahway, Bayonne, Belleville)
- **Red (1–3):** Below average districts (e.g., Newark, Elizabeth)

Hover over any district to see its name and rating.

### Best Match Areas (Green)
The intersection of the transit zone and high-rated school districts. These bright green zones represent the "sweet spot" — areas with both good transit access to Midtown Manhattan AND strong public schools. Use the **Minimum School Rating** slider in the sidebar to adjust the threshold.

## Sidebar Controls

- **Show Transit Zone** — Toggle the 60-minute isochrone on/off
- **Show School Districts** — Toggle school district boundaries on/off
- **Show Best Match Areas** — Toggle the intersection highlight on/off
- **Min School Rating** — Slider (1–10) to set the minimum school rating for the best match computation

## Tech Stack

- Next.js 14 (App Router)
- Mapbox GL JS via react-map-gl
- Turf.js for geospatial intersection
- Tailwind CSS
- TypeScript
