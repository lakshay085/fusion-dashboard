# 🛰️ Intelligence Fusion Dashboard

**Multi-Source Strategic Intelligence Fusion Dashboard** — A web-based geospatial common operating picture (COP) that unifies OSINT, HUMINT, and IMINT data on an interactive terrain map.

## 🚀 Quick Start

### Frontend (Vite + React)
```bash
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

### Backend (Express.js) — Optional
```bash
cd server
npm install
cp ../.env.example ../.env  # Edit with your credentials
npm start
```

> **Note:** The dashboard works fully with demo data even without the backend. The backend is only needed for MongoDB and S3 integration.

## 📂 Project Structure
```
├── src/
│   ├── components/
│   │   ├── MapView.jsx         # Leaflet map with markers & pop-ups
│   │   ├── Sidebar.jsx         # Stats, filters, activity feed
│   │   └── FileUploader.jsx    # Drag-and-drop file ingestion
│   ├── data/
│   │   └── mockData.js         # Demo intelligence nodes
│   ├── utils/
│   │   ├── dataParser.js       # CSV/Excel/JSON/JPEG parser
│   │   └── api.js              # Backend API client
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # Entry point
│   └── index.css               # Design system
├── server/
│   ├── index.js                # Express server
│   └── routes/
│       ├── osint.js            # MongoDB OSINT endpoint
│       ├── imint.js            # S3 IMINT endpoint
│       └── upload.js           # File upload endpoint
├── .env.example                # Environment variable template
└── vercel.json                 # Vercel deployment config
```

## 🗺️ Features

- **Interactive Terrain Map** — Esri satellite imagery tiles via Leaflet.js
- **Color-Coded Markers** — 🔵 OSINT • 🟡 HUMINT • 🔴 IMINT
- **Hover Pop-ups** — Image preview + full metadata without leaving map
- **Drag & Drop Upload** — CSV, Excel, JSON, JPEG files parsed in real-time
- **Layer Filters** — Toggle intelligence types on/off
- **Live Stats** — Real-time node counts by type
- **Activity Feed** — Log of all data ingestion events
- **MongoDB Integration** — Auto-pull OSINT from MongoDB Atlas
- **S3 Integration** — Retrieve IMINT imagery from AWS S3
- **Dark Mode UI** — Premium glassmorphism design

## 🌐 Deployment

### Frontend → Vercel
```bash
npm run build       # Builds to dist/
vercel deploy       # Or push to GitHub + connect to Vercel
```

### Backend → Render
1. Push `server/` to a repo
2. Connect to Render as a **Web Service**
3. Set environment variables in Render dashboard
4. Set Build Command: `npm install`
5. Set Start Command: `npm start`

## 📊 Data Schema
```json
{
  "id": "node_001",
  "type": "IMINT",
  "latitude": 28.6139,
  "longitude": 77.2090,
  "timestamp": "2026-04-18T10:30:00Z",
  "source": "Satellite Feed Alpha",
  "description": "Vehicle convoy north of sector 4",
  "image_url": "https://your-bucket.s3.amazonaws.com/imint/node_001.jpg"
}
```

## 📄 Sample Upload Files

Place sample CSV/JSON in `/samples/` for quick testing.

### CSV Format
```csv
id,type,latitude,longitude,timestamp,source,description
osint_100,OSINT,28.6139,77.2090,2026-04-18T10:00:00Z,Wire Feed,Activity near India Gate
```

### JSON Format
```json
[
  {
    "id": "humint_100",
    "type": "HUMINT",
    "latitude": 30.7333,
    "longitude": 76.7794,
    "source": "Field Agent",
    "description": "New checkpoint established"
  }
]
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Vite + React |
| Map | Leaflet.js + Esri Satellite Tiles |
| File Parsing | PapaParse (CSV) + SheetJS (Excel) |
| Backend | Express.js |
| Database | MongoDB Atlas |
| Cloud Storage | AWS S3 |
| Deployment | Vercel (frontend) + Render (backend) |

---

**Built for CYBERJOAR AI — Assignment OC.41335.2026.59218**
