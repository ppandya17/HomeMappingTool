# HomeMappingTool

An interactive map application that helps home buyers find the best neighborhoods near NYC by overlaying **transit accessibility** and **school quality** data. It highlights "sweet spot" areas where great public schools and easy commutes to Midtown Manhattan overlap.

## Features

- **60-Minute Transit Isochrone** — Visualizes everywhere reachable from Midtown Manhattan (42nd St & 6th Ave) within 60 minutes by public transit, powered by the Mapbox Isochrone API.
- **NJ School District Ratings** — Displays Northern New Jersey school districts color-coded by quality rating (1-10 scale), with hover tooltips showing district name and rating.
- **Best Match Intersection** — Computes and highlights the geographic overlap between the transit zone and high-rated school districts using Turf.js, so you can instantly see areas with both a short commute and strong schools.
- **Interactive Sidebar Controls** — Toggle each layer on/off and adjust the minimum school rating threshold with a slider.
- **Map Legend** — On-map and sidebar legends for quick reference of all color codes.

## Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 14](https://nextjs.org/) (App Router) | React framework with server components |
| [React Map GL](https://visgl.github.io/react-map-gl/) | React wrapper for Mapbox GL JS |
| [Mapbox GL JS v3](https://docs.mapbox.com/mapbox-gl-js/) | Map rendering and the Isochrone API |
| [Turf.js](https://turfjs.org/) | Geospatial intersection computation |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| TypeScript | Type safety across the codebase |

## Project Structure

```
HomeMappingTool/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Entry point — renders MapContainer
├── components/
│   ├── map/
│   │   ├── MapContainer.tsx # Main map component, manages state & layers
│   │   ├── IsochroneLayer.tsx # Fetches & renders the transit isochrone
│   │   └── mapStyles.ts     # Mapbox layer paint/style definitions
│   ├── schools/
│   │   ├── SchoolLayer.tsx  # Loads GeoJSON, enriches with ratings, renders districts
│   │   └── index.ts         # Barrel export
│   └── ui/
│       ├── IntersectionLayer.tsx # Computes transit + school overlap via Turf.js
│       ├── Legend.tsx        # Floating on-map legend
│       └── Sidebar.tsx      # Layer toggles and rating slider
├── lib/
│   ├── constants.ts         # Map center, zoom, isochrone origin & duration
│   ├── schoolRatings.ts     # District name → rating mapping and color function
│   └── types.ts             # Shared TypeScript interfaces
├── public/
│   └── data/
│       └── nj_school_districts.geojson  # NJ school district boundaries
├── .env.local.example       # Template for Mapbox token
├── next.config.mjs
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## Getting Started

### Prerequisites

- **Node.js 18+**
- A free **Mapbox access token** (see below)

### Get a Mapbox Token

1. Create a free account at [mapbox.com/signup](https://account.mapbox.com/auth/signup/)
2. Go to [Access Tokens](https://account.mapbox.com/access-tokens/)
3. Copy your default public token (starts with `pk.`)

### Install & Run

```bash
# Clone the repository
git clone https://github.com/ppandya17/HomeMappingTool.git
cd HomeMappingTool

# Install dependencies
npm install

# Set up your environment
cp .env.local.example .env.local
# Edit .env.local and paste your Mapbox token:
#   NEXT_PUBLIC_MAPBOX_TOKEN=pk.your_token_here

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

### Transit Isochrone Layer

On load, the app calls the [Mapbox Isochrone API](https://docs.mapbox.com/api/navigation/isochrone/) with:
- **Origin:** 42nd St & 6th Ave, Manhattan (`-73.9857, 40.7549`)
- **Mode:** Public transit
- **Duration:** 60 minutes

The returned polygon is rendered as a semi-transparent blue overlay on the map.

### School District Layer

School district boundaries are loaded from a local GeoJSON file (`public/data/nj_school_districts.geojson`). Each district is enriched at runtime with a hardcoded quality rating (1-10) and color-coded:

| Rating | Color | Label |
|---|---|---|
| 8 - 10 | Green | Excellent |
| 6 - 7 | Yellow | Good |
| 4 - 5 | Orange | Average |
| 1 - 3 | Red | Below Average |

Hovering over a district displays a popup with its name and rating.

### Intersection (Best Match) Layer

Using [Turf.js `intersect()`](https://turfjs.org/docs/api/intersect), the app computes the geographic overlap between the transit isochrone polygon and each school district that meets the minimum rating threshold. The resulting polygons are rendered in bright green, highlighting the ideal areas for home buyers.

## Sidebar Controls

| Control | Description |
|---|---|
| **Show Transit Zone** | Toggle the 60-minute transit isochrone on/off |
| **Show School Districts** | Toggle school district boundaries on/off |
| **Show Best Match Areas** | Toggle the intersection highlights on/off |
| **Min School Rating** | Slider (1-10) to set the minimum school rating for best match computation |

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Run the production server |
| `npm run lint` | Run ESLint |

## License

This project is for personal/educational use.
