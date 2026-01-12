import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { 
  Calendar, 
  Plus, 
  Search, 
  Filter, 
  ChevronRight, 
  Clock, 
  CheckCircle2, 
  FileText 
} from 'lucide-react';

export const Eventos = () => {
  const navigate = useNavigate();
  const [eventos, setEventos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEventos();
  }, []);

  const fetchEventos = async () => {
    try {
      const response = await api.get('/eventos');
      setEventos(response.data);
    } catch (error) {
      console.error("Error al cargar eventos", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusStyle = (estado: string) => {
    switch (estado) {
      case 'reservado': return 'bg-blue-100 text-blue-700';
      case 'cotizacion': return 'bg-gray-100 text-gray-600';
      case 'finalizado': return 'bg-green-100 text-green-700';
      case 'en_curso': return 'bg-purple-100 text-purple-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) return <div className="p-10 text-center">Cargando agenda...</div>;

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Gestión de Eventos</h1>
          <p className="text-gray-500 text-sm">Listado de cotizaciones y reservaciones activas</p>
        </div>
        <button 
          onClick={() => navigate('/eventos/nuevo')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 font-bold transition-all shadow-lg shadow-blue-100"
        >
          <Plus size={20} /> Nueva Cotización
        </button>
      </div>

      {/* FILTROS Y BÚSQUEDA */}
      <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar evento o cliente..." 
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 text-gray-600 rounded-lg text-sm hover:bg-gray-100">
            <Filter size={16} /> Filtros
          </button>
        </div>
      </div>

      {/* TABLA DE EVENTOS */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Evento / Cliente</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Fecha y Hora</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Monto</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Estatus</th>
              <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {eventos.map((evento) => (
              <tr key={evento.id} className="hover:bg-gray-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                      <FileText size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">{evento.nombre_evento}</p>
                      <p className="text-xs text-gray-400 truncate max-w-[200px]">{evento.direccion_entrega}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1.5 text-sm text-gray-700 font-medium">
                      <Calendar size={14} className="text-gray-400" />
                      {new Date(evento.fecha_evento).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                      <Clock size={14} />
                      {evento.hora_inicio.slice(0, 5)} - {evento.hora_fin.slice(0, 5)}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm font-bold text-slate-900">${evento.precio_total}</p>
                  <p className="text-[10px] text-gray-400 uppercase font-bold">USD</p>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusStyle(evento.estado)}`}>
                    {evento.estado}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 hover:bg-white hover:shadow-md rounded-full transition-all text-gray-400 hover:text-blue-600">
                    <ChevronRight size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {eventos.length === 0 && (
          <div className="p-20 text-center">
            <div className="inline-block p-4 bg-gray-50 rounded-full mb-4">
              <Calendar size={32} className="text-gray-300" />
            </div>
            <p className="text-gray-500 font-medium">No hay eventos registrados para este periodo.</p>
          </div>
        )}
      </div>
    </div>
  );
};