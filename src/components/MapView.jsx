import { useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix Leaflet default marker icon issue with bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const TYPE_COLORS = {
    OSINT: '#3b82f6',
    HUMINT: '#eab308',
    IMINT: '#ef4444'
};

const TYPE_CLASSES = {
    OSINT: 'osint',
    HUMINT: 'humint',
    IMINT: 'imint'
};

function createCustomIcon(type) {
    const color = TYPE_COLORS[type] || '#6366f1';
    const cls = TYPE_CLASSES[type] || 'osint';
    return L.divIcon({
        className: '',
        html: `
      <div class="custom-marker ${cls}" style="position:relative;">
        <div class="marker-pulse ${cls}"></div>
      </div>
    `,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
        popupAnchor: [0, -12]
    });
}

function formatTimestamp(ts) {
    if (!ts) return 'N/A';
    try {
        return new Date(ts).toLocaleString('en-US', {
            month: 'short', day: 'numeric', year: 'numeric',
            hour: '2-digit', minute: '2-digit', hour12: false
        });
    } catch {
        return ts;
    }
}

function MapView({ nodes }) {
    // India center
    const center = [22.5, 78.5];
    const zoom = 5;

    return (
        <div className="map-container">
            <MapContainer
                center={center}
                zoom={zoom}
                style={{ width: '100%', height: '100%' }}
                zoomControl={true}
                attributionControl={true}
            >
                {/* Satellite/Terrain Tile Layer */}
                <TileLayer
                    url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                    attribution="Tiles &copy; Esri"
                    maxZoom={19}
                />
                {/* Labels overlay */}
                <TileLayer
                    url="https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"
                    attribution=""
                    maxZoom={19}
                />

                {/* Intelligence Markers */}
                {nodes.map((node) => (
                    <Marker
                        key={node.id}
                        position={[node.latitude, node.longitude]}
                        icon={createCustomIcon(node.type)}
                    >
                        <Popup maxWidth={340} minWidth={280}>
                            <div className="popup-content">
                                {/* Image for IMINT */}
                                {node.image_url ? (
                                    <div className="popup-image-container">
                                        <img
                                            src={node.image_url}
                                            alt={node.description}
                                            className="popup-image"
                                            onError={(e) => {
                                                e.target.style.display = 'none';
                                                e.target.parentElement.innerHTML = '<div class="popup-no-image">📸 Image unavailable</div>';
                                            }}
                                        />
                                    </div>
                                ) : (
                                    <div className="popup-image-container">
                                        <div className="popup-no-image">
                                            {node.type === 'OSINT' ? '🌐' : node.type === 'HUMINT' ? '👤' : '📡'} {node.type} Intelligence
                                        </div>
                                    </div>
                                )}

                                <div className="popup-body">
                                    <span className={`popup-type-badge ${TYPE_CLASSES[node.type]}`}>
                                        {node.type}
                                    </span>
                                    <div className="popup-title">{node.source}</div>
                                    <div className="popup-description">{node.description}</div>

                                    <div className="popup-meta">
                                        <div className="popup-meta-item">
                                            <span className="popup-meta-label">Coordinates</span>
                                            <span className="popup-meta-value">
                                                {node.latitude.toFixed(4)}, {node.longitude.toFixed(4)}
                                            </span>
                                        </div>
                                        <div className="popup-meta-item">
                                            <span className="popup-meta-label">Timestamp</span>
                                            <span className="popup-meta-value">{formatTimestamp(node.timestamp)}</span>
                                        </div>
                                        <div className="popup-meta-item">
                                            <span className="popup-meta-label">Node ID</span>
                                            <span className="popup-meta-value">{node.id}</span>
                                        </div>
                                        <div className="popup-meta-item">
                                            <span className="popup-meta-label">Source</span>
                                            <span className="popup-meta-value">{node.source}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>

            {/* Map Legend */}
            <div className="map-legend">
                <div className="legend-title">Intelligence Types</div>
                <div className="legend-items">
                    <div className="legend-item">
                        <div className="legend-dot osint"></div>
                        OSINT — Open Source
                    </div>
                    <div className="legend-item">
                        <div className="legend-dot humint"></div>
                        HUMINT — Human Intelligence
                    </div>
                    <div className="legend-item">
                        <div className="legend-dot imint"></div>
                        IMINT — Imagery Intelligence
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MapView;
