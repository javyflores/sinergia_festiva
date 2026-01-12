import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Layout } from './components/Layout';
import { useAuthStore } from './store/useAuthStore';
import { Inventario } from './pages/Inventario';
import { NuevoEvento } from './pages/NuevoEvento';
import { Eventos } from './pages/Eventos';
import { Pagos } from './pages/Pagos';
import { Logistica } from './pages/Logistica';

// Un componente sencillo para proteger rutas después
const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const token = useAuthStore((state) => state.token);
  return token ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Rutas con Sidebar */}
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="inventario" element={<Inventario />} />
          <Route path="eventos/nuevo" element={<NuevoEvento />} />
          <Route path="eventos" element={<Eventos />} />
          <Route path="pagos" element={<Pagos />} />
          <Route path="logistica" element={<Logistica />} />
          {/* Agregaremos los demás módulos aquí */}


        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
