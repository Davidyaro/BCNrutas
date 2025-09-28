import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';

function ZoomTo({ lat, lng, zoom = 16 }) {
    const map = useMap();
    map.setView([lat, lng], zoom, { animate: true });
    return null;
}

export default function Mapa() {
    const puntos = useMemo(() => ([
        { id: 1, nombre: 'Parc de la Ciutadella', lat: 41.388, lng: 2.186, historia: 'Aquí contarás tu historia.' },
        { id: 2, nombre: 'Montjuïc', lat: 41.363, lng: 2.158, historia: 'Otra historia por aquí.' },
    ]), []);

    return (
        <div style={{ width: '100vw', height: '100vh' }}>
            <MapContainer
                center={[41.387, 2.17]}
                zoom={12}
                style={{ width: '100%', height: '100%' }}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="&copy; OpenStreetMap contributors"
                />
                {puntos.map(p => (
                    <CircleMarker
                        key={p.id}
                        center={[p.lat, p.lng]}
                        radius={10}
                        pathOptions={{ fillOpacity: 0.8 }}
                        eventHandlers={{ click: (e) => e.target.openPopup() }}
                    >
                        <Popup>
                            <b>{p.nombre}</b>
                            <div style={{ marginTop: 6 }}>{p.historia}</div>
                            <ZoomTo lat={p.lat} lng={p.lng} />
                        </Popup>
                    </CircleMarker>
                ))}
            </MapContainer>

            <div style={{ position: 'fixed', top: 12, left: 12, zIndex: 1000 }}>
                <Link to="/" className="App-link" style={{ background: 'rgba(255,255,255,0.9)', padding: '6px 10px', borderRadius: 8 }}>
                    ← Volver a “Principal”
                </Link>
            </div>
        </div>
    );
}
