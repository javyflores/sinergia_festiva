import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { 
  Truck, 
  User, 
  MapPin, 
  Navigation, 
  CheckCircle, 
  Clock,
  ChevronRight
} from 'lucide-react';

export const Logistica = () => {
  const [rutas, setRutas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLogistica();
  }, []);

  const fetchLogistica = async () => {
    try {
      // Este endpoint debe traer los eventos con su información de transporte
      const response = await api.get('/logistica');
      setRutas(response.data);
    } catch (error) {
      console.error("Error cargando logística", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (estado: string) => {
    switch (estado) {
      case 'en_ruta': return 'text-amber-600 bg-amber-50 border-amber-100';
      case 'entregado': return 'text-green-600 bg-green-50 border-green-100';
      case 'pendiente': return 'text-blue-600 bg-blue-50 border-blue-100';
      default: return 'text-gray-600 bg-gray-50 border-gray-100';
    }
  };

  if (loading) return <div className="p-10 text-center">Cargando rutas de despacho...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Logística y Despacho</h1>
          <p className="text-gray-500 text-sm">Control de flota y entregas en tiempo real</p>
        </div>
        <div className="flex gap-2">
           <span className="flex items-center gap-1 text-xs font-medium bg-white px-3 py-1 rounded-full border shadow-sm">
             <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div> 2 En Ruta
           </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {rutas.map((ruta) => (
          <div key={ruta.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              
              {/* INFO DEL EVENTO */}
              <div className="flex gap-4 items-start flex-1">
                <div className="p-3 bg-blue-600 text-white rounded-xl">
                  <Navigation size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{ruta.evento?.nombre_evento}</h3>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                    <MapPin size={14} />
                    <span className="truncate max-w-xs">{ruta.evento?.direccion_entrega}</span>
                  </div>
                  <div className="flex items-center gap-4 mt-3">
                    <span className="flex items-center gap-1 text-xs font-bold text-slate-500">
                      <Clock size={14} /> {ruta.evento?.hora_inicio.slice(0,5)}
                    </span>
                    <span className={`px-3 py-0.5 rounded-full text-[10px] font-black border uppercase ${getStatusColor(ruta.estado)}`}>
                      {ruta.estado}
                    </span>
                  </div>
                </div>
              </div>

              {/* ASIGNACIÓN (CHOFER Y VEHÍCULO) */}
              <div className="flex flex-wrap gap-4 lg:border-l lg:pl-8 border-gray-100">
                <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl min-w-[180px]">
                  <div className="bg-white p-2 rounded-lg shadow-sm">
                    <User size={18} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Transportista</p>
                    <p className="text-sm font-bold text-gray-700">{ruta.usuario?.nombre || 'No asignado'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl min-w-[180px]">
                  <div className="bg-white p-2 rounded-lg shadow-sm">
                    <Truck size={18} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Vehículo</p>
                    <p className="text-sm font-bold text-gray-700">{ruta.vehiculo || 'Camión NPR - A1'}</p>
                  </div>
                </div>
              </div>

              {/* ACCIÓN RÁPIDA */}
              <button className="bg-slate-900 hover:bg-slate-800 text-white p-3 rounded-xl transition-all flex items-center justify-center">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        ))}

        {rutas.length === 0 && (
          <div className="bg-white border-2 border-dashed border-gray-200 rounded-3xl p-20 text-center">
            <Truck size={48} className="mx-auto text-gray-200 mb-4" />
            <p className="text-gray-400 font-medium">No hay despachos programados para hoy.</p>
          </div>
        )}
      </div>
    </div>
  );
};