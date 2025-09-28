import { Routes, Route } from 'react-router-dom';
import Principal from './Principal'; // els tens a src/
import Mapa from './Mapa';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Principal />} />
      <Route path="/mapa" element={<Mapa />} />
    </Routes>
  );
}
