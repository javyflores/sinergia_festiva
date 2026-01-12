import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { Package, MapPin, Tag, RefreshCw, Loader2 } from 'lucide-react';

export const Inventario = () => {
  const [unidades, setUnidades] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchInventario = async () => {
    try {
      const response = await api.get('/inventario');
      setUnidades(response.data);
    } catch (error) {
      console.error("Error cargando inventario", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateEstado = async (id: string, nuevoEstado: string) => {
    setUpdatingId(id);
    try {
      // Llamada al endpoint PATCH que creamos en NestJS
      await api.patch(`/inventario/${id}/estado`, { estado: nuevoEstado });
      // Actualizamos el estado local sin recargar toda la página
      setUnidades(prev => prev.map(u => u.id === id ? { ...u, estado: nuevoEstado } : u));
    } catch (error) {
      alert("No se pudo actualizar el estado");
    } finally {
      setUpdatingId(null);
    }
  };

  useEffect(() => {
    fetchInventario();
  }, []);

  const getStatusStyle = (estado: string) => {
    switch (estado.toLowerCase()) {
      case 'disponible': return 'bg-green-100 text-green-700 border-green-200';
      case 'mantenimiento': return 'bg-red-100 text-red-700 border-red-200';
      case 'sucio': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'alquilado': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  if (loading) return (
    <div className="flex h-full items-center justify-center">
      <Loader2 className="animate-spin text-blue-600" size={40} />
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Inventario Operativo</h1>
          <p className="text-gray-500 text-sm">Gestiona el estado real de tus equipos físicos.</p>
        </div>
        <button onClick={fetchInventario} className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
          <RefreshCw size={20} />
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Equipo</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Nro. Serie</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Ubicación</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Estado Actual</th>
              <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase">Cambiar Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {unidades.map((unidad) => (
              <tr key={unidad.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
                      <Tag size={18} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{unidad.servicio?.nombre}</p>
                      <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">{unidad.servicio?.tipo}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600 font-mono">{unidad.numero_serie}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1 text-sm text-gray-500 italic">
                    <MapPin size={14} />
                    {unidad.ubicacion_actual}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusStyle(unidad.estado)}`}>
                    {updatingId === unidad.id ? 'ACTUALIZANDO...' : unidad.estado.toUpperCase()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <select 
                    disabled={updatingId === unidad.id}
                    value={unidad.estado}
                    onChange={(e) => handleUpdateEstado(unidad.id, e.target.value)}
                    className="bg-gray-50 border border-gray-200 text-gray-700 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 outline-none cursor-pointer"
                  >
                    <option value="disponible">Marcar: Disponible</option>
                    <option value="sucio">Marcar: Sucio / Limpieza</option>
                    <option value="mantenimiento">Marcar: Mantenimiento</option>
                    <option value="alquilado">Marcar: Alquilado</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};