import React from 'react';
import { Link, useNavigate, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  Calendar, 
  Truck, 
  CreditCard, 
  BarChart3, 
  LogOut 
} from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

export const Layout = () => {
  const logout = useAuthStore((state) => state.logout);
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' },
    { icon: <Package size={20} />, label: 'Inventario', path: '/inventario' },
    { icon: <Calendar size={20} />, label: 'Eventos', path: '/eventos' },
    { icon: <Truck size={20} />, label: 'Logística', path: '/logistica' },
    { icon: <CreditCard size={20} />, label: 'Pagos', path: '/pagos' },
    { icon: <BarChart3 size={20} />, label: 'Reportes', path: '/reportes' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* SIDEBAR */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6 text-xl font-bold border-b border-slate-800 text-blue-400">
          Sinergia Festiva
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors text-slate-300 hover:text-white"
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="mb-4 px-2">
            <p className="text-sm font-medium text-slate-400">Usuario</p>
            <p className="text-xs text-slate-500">{user?.correo_electronico}</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full p-3 text-red-400 hover:bg-red-900/20 rounded-lg transition-colors"
          >
            <LogOut size={20} />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 p-8 overflow-y-auto">
        <Outlet /> {/* Aquí se renderizarán las páginas como Dashboard */}
      </main>
    </div>
  );
};