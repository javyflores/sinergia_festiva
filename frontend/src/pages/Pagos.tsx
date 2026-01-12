import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { 
  CreditCard, 
  Plus, 
  DollarSign, 
  Hash, 
  Calendar as CalendarIcon, 
  ArrowLeftCircle 
} from 'lucide-react';

export const Pagos = () => {
  const [pagos, setPagos] = useState<any[]>([]);
  const [eventos, setEventos] = useState<any[]>([]);
  const [selectedEvento, setSelectedEvento] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [nuevoPago, setNuevoPago] = useState({
    monto: 0,
    moneda: 'USD',
    metodo_pago: 'Efectivo',
    referencia: ''
  });

  useEffect(() => {
    fetchEventos();
  }, []);

  const fetchEventos = async () => {
    const res = await api.get('/eventos');
    setEventos(res.data);
  };

  const fetchPagosEvento = async (id: string) => {
    setSelectedEvento(id);
    const res = await api.get(`/pagos/evento/${id}`);
    setPagos(res.data);
  };

  const registrarPago = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/pagos', { ...nuevoPago, id_evento: selectedEvento });
      alert('Pago registrado correctamente');
      setShowModal(false);
      fetchPagosEvento(selectedEvento); // Recargar historial
    } catch (error) {
      alert('Error al registrar pago');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">Control de Pagos</h1>
        {selectedEvento && (
          <button 
            onClick={() => setShowModal(true)}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-bold transition-all"
          >
            <Plus size={18} /> Registrar Abono
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* BUSCADOR DE EVENTO */}
        <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
          <label className="block text-sm font-bold text-gray-700 mb-3">Seleccionar Evento</label>
          <select 
            className="w-full p-2.5 border rounded-xl bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => fetchPagosEvento(e.target.value)}
            value={selectedEvento}
          >
            <option value="">Seleccione un evento...</option>
            {eventos.map(ev => (
              <option key={ev.id} value={ev.id}>{ev.nombre_evento} - ${ev.precio_total}</option>
            ))}
          </select>
          {!selectedEvento && (
            <p className="mt-4 text-sm text-gray-400 italic">Selecciona un evento para ver su historial de pagos y saldo pendiente.</p>
          )}
        </div>

        {/* HISTORIAL DE PAGOS */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Fecha</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Método</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase">Referencia</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase text-right">Monto</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {pagos.map((pago) => (
                <tr key={pago.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(pago.fecha_pago).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs font-medium px-2 py-1 bg-slate-100 rounded text-slate-700">
                      {pago.metodo_pago}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-mono text-gray-400">
                    {pago.referencia || 'N/A'}
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-green-600">
                    {pago.monto} {pago.moneda}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {selectedEvento && pagos.length === 0 && (
            <div className="p-10 text-center text-gray-400 italic">No hay abonos registrados para este evento.</div>
          )}
        </div>
      </div>

      {/* MODAL REGISTRO PAGO */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <CreditCard className="text-blue-600" /> Nuevo Abono
            </h2>
            <form onSubmit={registrarPago} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Monto</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-2.5 text-gray-400" size={16} />
                  <input 
                    type="number" step="0.01" required
                    className="w-full pl-9 p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    onChange={(e) => setNuevoPago({...nuevoPago, monto: parseFloat(e.target.value)})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Moneda</label>
                  <select 
                    className="w-full p-2 border rounded-lg bg-gray-50"
                    onChange={(e) => setNuevoPago({...nuevoPago, moneda: e.target.value})}
                  >
                    <option value="USD">USD ($)</option>
                    <option value="VES">VES (Bs.)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Método</label>
                  <select 
                    className="w-full p-2 border rounded-lg bg-gray-50"
                    onChange={(e) => setNuevoPago({...nuevoPago, metodo_pago: e.target.value})}
                  >
                    <option value="Efectivo">Efectivo</option>
                    <option value="Transferencia">Transferencia</option>
                    <option value="Pago Móvil">Pago Móvil</option>
                    <option value="Zelle">Zelle</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Referencia / Nota</label>
                <input 
                  type="text"
                  className="w-full p-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                  onChange={(e) => setNuevoPago({...nuevoPago, referencia: e.target.value})}
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button 
                  type="button" 
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2 text-gray-500 font-bold hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all"
                >
                  Confirmar Pago
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};