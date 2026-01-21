import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './presentation/components/layout/Navbar';
import { Footer } from './presentation/components/layout/Footer';
import { Home } from './presentation/pages/Home';
import { Haciendas } from './presentation/pages/Haciendas';
import { Reservas } from './presentation/pages/Reservas';
import { Consultas } from './presentation/pages/Consultas';
import { HaciendaDetails } from './presentation/pages/HaciendaDetails';
import './presentation/styles/globals.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/haciendas" element={<Haciendas />} />
            <Route path="/haciendas/:id" element={<HaciendaDetails />} />
            <Route path="/reservas" element={<Reservas />} />
            <Route path="/consultas" element={<Consultas />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
