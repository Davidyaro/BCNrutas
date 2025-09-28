import { Link } from 'react-router-dom';
import './App.css';
import MapBackground from './MapBackground'; // <-- en src/
import logo from './logo.svg';               // <-- en src/

export default function Principal() {
    return (
        <>
            <MapBackground />
            <div className="App app-content">
                <header className="App-header">
                    <h1>Barcelonarutas</h1>
                    <p>Això és la pantalla amb mapa de fons.</p>
                    <Link to="/mapa" className="App-link" style={{ marginTop: 16 }}>
                        Anar a “Mapa”
                    </Link>
                </header>
            </div>
        </>
    );
}
