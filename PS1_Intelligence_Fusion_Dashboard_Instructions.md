# Problem Statement 1: Multi-Source Intelligence Fusion Dashboard
**Assignment Code:** OC.41335.2026.59218 — CYBERJOAR AI  
**Deadline:** 20th April 2026 — 5:00 PM  
**Submission Email:** Sashrik@cyberjoar.com

---

## Project Overview

Design and develop a **web-based Strategic Fusion Dashboard** that centralizes fragmented intelligence data from multiple sources (OSINT, HUMINT, IMINT) into a single, unified geospatial interface — providing analysts with a real-time "common operating picture."

---

## Problem Being Solved

Modern intelligence analysts are forced to toggle between database viewers, spreadsheets, and image galleries. This causes:

- Delayed reaction times
- Lack of situational awareness
- No unified terrain map to anchor intelligence to physical locations
- No interactive inspection of raw imagery without navigating away from the map

---

## Objectives

1. Automate OSINT retrieval from cloud-based storage and NoSQL databases.
2. Enable seamless manual ingestion of field reports (CSV / Excel / JSON) and satellite imagery via drag-and-drop.
3. Visualize all data points as interactive geospatial markers (dots) on a terrain-specific map.
4. Enhance analyst efficiency through "hover-and-view" functionality — instant visual confirmation of IMINT data via pop-up windows.

---

## Functional Requirements

### 1. Data Ingestion
| Source | Format | Method |
|--------|--------|--------|
| OSINT | MongoDB collections | Automated API pull |
| OSINT | AWS S3 buckets | Automated cloud retrieval |
| HUMINT | CSV / Excel / JSON | Manual drag-and-drop upload |
| IMINT | JPEG / JPG images | Manual drag-and-drop upload |

### 2. Map Interface
- High-fidelity **fixed terrain map** using one of:
  - **Mapbox GL JS** (recommended)
  - Leaflet.js
  - OpenLayers
- Map must be interactive, zoomable, and pannable.
- Terrain/satellite tile layer preferred for realism.

### 3. Visualization
- All intelligence data points rendered as **dynamic dots** on the map.
- Each dot positioned using **latitude/longitude** coordinates from the data.
- Dots should be **color-coded** by intelligence type:
  - 🔵 Blue — OSINT
  - 🟡 Yellow — HUMINT
  - 🔴 Red — IMINT

### 4. Interactivity — Hover-and-View
- **Cursor hover** over any dot triggers a **modal / pop-up window**.
- Pop-up displays:
  - Associated image (for IMINT nodes)
  - Metadata (source, timestamp, coordinates, description)
- Pop-up must appear **without navigating away** from the map view.

---

## Technical Stack (Recommended)

| Layer | Technology |
|-------|------------|
| Frontend | React.js or plain HTML/CSS/JS |
| Map Library | Mapbox GL JS or Leaflet.js |
| Backend | Node.js (Express) or Python (FastAPI/Flask) |
| Database | MongoDB Atlas (for OSINT) |
| Cloud Storage | AWS S3 (for IMINT imagery) |
| File Parsing | PapaParse (CSV), SheetJS (Excel), native JSON |
| Hosting/Demo | Vercel, Netlify, or Render (free tier) |

---

## Data Schema (Suggested)

Each intelligence node on the map should follow this structure:

```json
{
  "id": "node_001",
  "type": "IMINT",
  "latitude": 28.6139,
  "longitude": 77.2090,
  "timestamp": "2026-04-18T10:30:00Z",
  "source": "Satellite Feed Alpha",
  "description": "Vehicle convoy spotted near sector 4",
  "image_url": "https://your-s3-bucket.amazonaws.com/imint/node_001.jpg"
}
```

---

## Build Plan

### Day 1 — Setup & Map Foundation
- [ ] Initialize project (React or HTML)
- [ ] Integrate Mapbox / Leaflet with terrain tiles
- [ ] Render static mock dots on the map using hardcoded coordinates
- [ ] Implement hover pop-up modal with dummy data

### Day 2 — Data Ingestion Layer
- [ ] Build drag-and-drop upload UI for CSV / JSON / JPEG files
- [ ] Parse uploaded files and convert to map markers dynamically
- [ ] Connect to MongoDB Atlas — fetch OSINT data and render on map
- [ ] Connect to AWS S3 — retrieve IMINT images for pop-up display

### Day 3 — Polish & Deployment
- [ ] Color-code markers by intelligence type (OSINT / HUMINT / IMINT)
- [ ] Finalize pop-up design (image + metadata layout)
- [ ] Test all ingestion flows end-to-end
- [ ] Deploy to Vercel / Netlify / Render
- [ ] Get shareable live link for submission

---

## Submission Requirements

As per CYBERJOAR assignment instructions:

1. **Functional Model** — The dashboard must be fully functional and accessible via a live link.
2. **Email to:** Sashrik@cyberjoar.com
3. **Email must include:**
   - ✅ Your **CV** (attached)
   - ✅ **Live link** to the working model
   - ✅ A few lines explaining your **logic / approach** (how you built it, what tech you used, key decisions made)

### Sample Logic Lines for Email
> *"The dashboard ingests OSINT data from MongoDB and S3 automatically, while HUMINT and IMINT are handled through a drag-and-drop interface with real-time CSV/JSON parsing. Intelligence nodes are rendered as color-coded geospatial markers on a Mapbox terrain map, and hovering over any marker triggers a modal pop-up displaying the associated imagery and metadata — all without leaving the map view."*

---

## Key Deliverable Checklist

- [ ] Live, shareable URL to the working dashboard
- [ ] Map renders with terrain tiles
- [ ] Dots appear on map based on lat/long data
- [ ] Hover pop-up shows image + metadata
- [ ] Drag-and-drop file upload works (CSV / JSON / JPEG)
- [ ] MongoDB data auto-ingested and rendered
- [ ] Color-coding by intelligence type
- [ ] CV attached in submission email
- [ ] Logic explanation written in email body

---

## Resources

- [Mapbox GL JS Docs](https://docs.mapbox.com/mapbox-gl-js/)
- [Leaflet.js Docs](https://leafletjs.com/)
- [MongoDB Atlas Free Tier](https://www.mongodb.com/cloud/atlas)
- [AWS S3 Free Tier](https://aws.amazon.com/s3/)
- [PapaParse CSV Parser](https://www.papaparse.com/)
- [Vercel Deployment](https://vercel.com/)

---

*Good luck! Build fast, deploy early, test thoroughly.*
