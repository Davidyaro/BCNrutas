import { MapContainer, TileLayer } from 'react-leaflet';

export default function MapBackground() {
    return (
        <MapContainer
            center={[41.387, 2.17]}
            zoom={12}
            zoomControl={false}
            attributionControl={false}
            className="map-bg"
            style={{ width: '100vw', height: '100vh' }}
        >
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
            />
        </MapContainer>
    );
}
