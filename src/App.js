import './App.css';
import { Route, Routes , BrowserRouter as Router, Navigate} from 'react-router-dom';
import Navbar from './components/navigate/navbar';
import ClienteTable from './components/cliente/vistas/ClienteTable';
import EmpleadoTable from './components/cliente/vistas/EmpleadoTable';
import VisitaTable from './components/cliente/vistas/VisitaTable';
import ServicoioRealizadoTable from './components/cliente/vistas/ServicioRealizadoTable';

function App() {
  return (
    <div className="App">
      <Router>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Navigate to="/visitas" replace />} />
          <Route path="/visitas" element={<VisitaTable/>}  />
          <Route path="/clientes" element={<ClienteTable/>}  />
          <Route path="/empleados" element={<EmpleadoTable/>}  />
          <Route path="/servicios" element={<ServicoioRealizadoTable/>}  />

        </Routes>
      </Router>
    </div>
  );
}

export default App;
