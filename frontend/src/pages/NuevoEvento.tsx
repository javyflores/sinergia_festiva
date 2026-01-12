import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';
import { Save, Plus, Trash2, Calendar, Clock, MapPin, User } from 'lucide-react';

export const NuevoEvento = () => {
  const navigate = useNavigate();
  const [serviciosDisponibles, setServiciosDisponibles] = useState<any[]>([]);
  const [evento, setEvento] = useState({
    nombre_evento: '',
    fecha_evento: '',
    hora_inicio: '',
    hora_fin: '',
    direccion_entrega: '',
    precio_total: 0,
    servicios: [] as any[]
  });

  useEffect(() => {
    // Cargar servicios para el selector
    api.get('/servicios').then(res => setServiciosDisponibles(res.data));
  }, []);

  const agregarServicio = () => {
    setEvento({
      ...evento,
      servicios: [...evento.servicios, { id_servicio: '', cantidad: 1, precio_final: 0 }]
    });
  };

  const eliminarServicio = (index: number) => {
    const nuevos = [...evento.servicios];
    nuevos.splice(index, 1);
    setEvento({ ...evento, servicios: nuevos });
  };

  const actualizarServicio = (index: number, campo: string, valor: any) => {
    const nuevos = [...evento.servicios];
    nuevos[index][campo] = valor;

    // Si cambia el servicio, autocompletar el precio base
    if (campo === 'id_servicio') {
      const serv = serviciosDisponibles.find(s => s.id === valor);
      if (serv) nuevos[index].precio_final = serv.precio_base;
    }

    // Calcular gran total
    const total = nuevos.reduce((sum, s) => sum + (Number(s.precio_final) * s.cantidad), 0);
    setEvento({ ...evento, servicios: nuevos, precio_total: total });
  };

  const guardarEvento = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/eventos', evento);
      alert('Cotización creada con éxito');
      navigate('/eventos');
    } catch (error) {
      alert('Error al guardar el evento');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Nueva Cotización</h1>
        <button 
          onClick={guardarEvento}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl flex items-center gap-2 font-bold transition-all shadow-lg shadow-green-200"
        >
          <Save size={20} /> Guardar Evento
        </button>
      </div>

      <form className="space-y-6">
        {/* SECCIÓN 1: DATOS GENERALES */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Nombre del Evento / Cliente</label>
            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-400" size={18} />
              <input 
                type="text" 
                className="w-full pl-10 p-2.5 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                placeholder="Ej: Cumpleaños de Samuel - La Lagunita"
                onChange={(e) => setEvento({...evento, nombre_evento: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Fecha</label>
            <input 
              type="date" 
              className="w-full p-2.5 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
              onChange={(e) => setEvento({...evento, fecha_evento: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Inicio</label>
              <input type="time" className="w-full p-2.5 border rounded-xl bg-gray-50" onChange={(e) => setEvento({...evento, hora_inicio: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Fin</label>
              <input type="time" className="w-full p-2.5 border rounded-xl bg-gray-50" onChange={(e) => setEvento({...evento, hora_fin: e.target.value})} />
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Dirección de Entrega</label>
            <textarea 
              className="w-full p-2.5 border rounded-xl bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500"
              rows={2}
              onChange={(e) => setEvento({...evento, direccion_entrega: e.target.value})}
            />
          </div>
        </div>

        {/* SECCIÓN 2: SERVICIOS */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-gray-800">Servicios y Equipos</h2>
            <button 
              type="button"
              onClick={agregarServicio}
              className="text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg flex items-center gap-1 text-sm font-bold transition-all"
            >
              <Plus size={18} /> Agregar Servicio
            </button>
          </div>

          {evento.servicios.map((item, index) => (
            <div key={index} className="flex gap-4 items-end bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div className="flex-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Servicio</label>
                <select 
                  className="w-full p-2 border rounded-lg bg-white mt-1"
                  onChange={(e) => actualizarServicio(index, 'id_servicio', e.target.value)}
                >
                  <option value="">Seleccione...</option>
                  {serviciosDisponibles.map(s => <option key={s.id} value={s.id}>{s.nombre} (${s.precio_base})</option>)}
                </select>
              </div>
              <div className="w-24">
                <label className="text-xs font-bold text-gray-500 uppercase">Cant.</label>
                <input 
                  type="number" 
                  className="w-full p-2 border rounded-lg bg-white mt-1"
                  value={item.cantidad}
                  onChange={(e) => actualizarServicio(index, 'cantidad', parseInt(e.target.value))}
                />
              </div>
              <div className="w-32">
                <label className="text-xs font-bold text-gray-500 uppercase">Precio ($)</label>
                <input 
                  type="number" 
                  className="w-full p-2 border rounded-lg bg-white mt-1 font-bold text-blue-600"
                  value={item.precio_final}
                  onChange={(e) => actualizarServicio(index, 'precio_final', parseFloat(e.target.value))}
                />
              </div>
              <button 
                type="button"
                onClick={() => eliminarServicio(index)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}

          <div className="pt-4 flex justify-end">
            <div className="text-right">
              <p className="text-gray-500 text-sm font-medium">Monto Total</p>
              <p className="text-3xl font-black text-slate-900">${evento.precio_total.toFixed(2)}</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};