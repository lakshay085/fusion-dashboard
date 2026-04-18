// Mock intelligence data for demo purposes
// Covers multiple Indian regions for a realistic Common Operating Picture

const mockData = [
  // OSINT nodes (Blue)
  {
    id: "osint_001",
    type: "OSINT",
    latitude: 28.6139,
    longitude: 77.2090,
    timestamp: "2026-04-18T10:30:00Z",
    source: "Social Media Monitoring",
    description: "Unusual social media activity detected near India Gate area. Multiple posts referencing large gathering.",
    image_url: null
  },
  {
    id: "osint_002",
    type: "OSINT",
    latitude: 28.5562,
    longitude: 77.1000,
    timestamp: "2026-04-18T08:15:00Z",
    source: "News Wire Feed",
    description: "Press reports indicate planned infrastructure development at IGI Airport peripheral zone.",
    image_url: null
  },
  {
    id: "osint_003",
    type: "OSINT",
    latitude: 19.0760,
    longitude: 72.8777,
    timestamp: "2026-04-17T22:45:00Z",
    source: "Maritime AIS Tracker",
    description: "Vessel AIS signal anomaly detected near Mumbai harbor. Ship ID does not match registered database.",
    image_url: null
  },
  {
    id: "osint_004",
    type: "OSINT",
    latitude: 26.9124,
    longitude: 75.7873,
    timestamp: "2026-04-18T06:00:00Z",
    source: "Open Data Portal",
    description: "Spike in utility consumption patterns near Jaipur industrial district. Possible new facility.",
    image_url: null
  },
  {
    id: "osint_005",
    type: "OSINT",
    latitude: 12.9716,
    longitude: 77.5946,
    timestamp: "2026-04-18T11:20:00Z",
    source: "Cyber Threat Feed",
    description: "Phishing campaign detected targeting defense sector emails originating from Bangalore relay nodes.",
    image_url: null
  },
  {
    id: "osint_006",
    type: "OSINT",
    latitude: 22.5726,
    longitude: 88.3639,
    timestamp: "2026-04-17T14:30:00Z",
    source: "Shipping Registry",
    description: "Cargo manifest discrepancy at Kolkata port. Declared weight does not match scanned container data.",
    image_url: null
  },

  // HUMINT nodes (Yellow)
  {
    id: "humint_001",
    type: "HUMINT",
    latitude: 28.7041,
    longitude: 77.1025,
    timestamp: "2026-04-18T07:00:00Z",
    source: "Field Agent Bravo-7",
    description: "Informant reported suspicious meetings near Connaught Place. Three unidentified individuals with radio equipment.",
    image_url: null
  },
  {
    id: "humint_002",
    type: "HUMINT",
    latitude: 34.0837,
    longitude: 74.7973,
    timestamp: "2026-04-18T04:30:00Z",
    source: "Border Patrol Unit Delta",
    description: "Unusual foot traffic observed along northern border trail at night. Estimated 8-12 individuals moving eastward.",
    image_url: null
  },
  {
    id: "humint_003",
    type: "HUMINT",
    latitude: 30.7333,
    longitude: 76.7794,
    timestamp: "2026-04-17T19:15:00Z",
    source: "Local Contact Network",
    description: "Reliable source reports new safehouse established in Chandigarh sector 22. Occupants unknown.",
    image_url: null
  },
  {
    id: "humint_004",
    type: "HUMINT",
    latitude: 17.3850,
    longitude: 78.4867,
    timestamp: "2026-04-18T09:45:00Z",
    source: "Field Agent Echo-3",
    description: "Arms dealer sighting at Hyderabad trade hub. Subject matches watchlist profile HVT-1192.",
    image_url: null
  },
  {
    id: "humint_005",
    type: "HUMINT",
    latitude: 25.3176,
    longitude: 82.9739,
    timestamp: "2026-04-17T16:00:00Z",
    source: "Ground Informant",
    description: "Local informant reports foreign national making inquiries about railway schedules at Varanasi junction.",
    image_url: null
  },

  // IMINT nodes (Red)
  {
    id: "imint_001",
    type: "IMINT",
    latitude: 28.6280,
    longitude: 77.2200,
    timestamp: "2026-04-18T10:30:00Z",
    source: "Satellite Feed Alpha",
    description: "Vehicle convoy spotted near sector 4. Estimated 12 vehicles in formation moving south.",
    image_url: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=400&h=300&fit=crop"
  },
  {
    id: "imint_002",
    type: "IMINT",
    latitude: 32.7266,
    longitude: 74.8570,
    timestamp: "2026-04-18T05:15:00Z",
    source: "UAV Surveillance Unit",
    description: "New construction identified near Jammu forward operating base. Structure appears to be a communications tower.",
    image_url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop"
  },
  {
    id: "imint_003",
    type: "IMINT",
    latitude: 15.3173,
    longitude: 75.7139,
    timestamp: "2026-04-17T12:45:00Z",
    source: "Aerial Recon Flight 7",
    description: "Large-scale ground disturbance detected near Hubli. Possible excavation or earthmoving operation.",
    image_url: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=300&fit=crop"
  },
  {
    id: "imint_004",
    type: "IMINT",
    latitude: 27.1767,
    longitude: 78.0081,
    timestamp: "2026-04-18T08:00:00Z",
    source: "Satellite Feed Gamma",
    description: "Camp setup detected in open area near Agra. Tents and vehicles visible. Est. 50-80 personnel.",
    image_url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop"
  },
  {
    id: "imint_005",
    type: "IMINT",
    latitude: 11.0168,
    longitude: 76.9558,
    timestamp: "2026-04-17T20:30:00Z",
    source: "Drone Recon Unit",
    description: "Unauthorized airstrip modification detected near Coimbatore. Runway extended by approximately 200m.",
    image_url: "https://images.unsplash.com/photo-1457364559154-aa2644600ebb?w=400&h=300&fit=crop"
  }
];

export default mockData;
