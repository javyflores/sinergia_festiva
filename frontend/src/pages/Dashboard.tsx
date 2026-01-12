import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { DollarSign, TrendingUp, AlertCircle, Users } from 'lucide-react';

export const Dashboard = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/reportes/gerencial');
        setData(response.data);
      } catch (error) {
        console.error("Error cargando reportes", error);
      }
    };
    fetchStats();
  }, []);

  if (!data) return <div className="p-10">Cargando estadísticas...</div>;

  const cards = [
    { title: 'Total Facturado', value: `$${data.finanzas.total_facturado}`, icon: <DollarSign className="text-blue-500" />, bg: 'bg-blue-50' },
    { title: 'Total Cobrado', value: `$${data.finanzas.total_cobrado}`, icon: <TrendingUp className="text-green-500" />, bg: 'bg-green-50' },
    { title: 'Por Cobrar', value: `$${data.finanzas.cuentas_por_cobrar}`, icon: <AlertCircle className="text-red-500" />, bg: 'bg-red-50' },
    { title: 'Balance Comisiones', value: `$${data.comisiones.balance_neto}`, icon: <Users className="text-purple-500" />, bg: 'bg-purple-50' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-8">Resumen Gerencial</h1>
      
      {/* TARJETAS DE INDICADORES */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {cards.map((card, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`${card.bg} p-3 rounded-lg`}>{card.icon}</div>
            <div>
              <p className="text-sm text-gray-500 font-medium">{card.title}</p>
              <p className="text-2xl font-bold text-gray-800">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* TABLA DE VENDEDORES */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold mb-4">Desempeño de Asesores</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 text-sm border-b">
                <th className="pb-3">Nombre</th>
                <th className="pb-3">Eventos</th>
                <th className="pb-3">Vendido</th>
              </tr>
            </thead>
            <tbody>
              {data.desempeno_vendedores.map((v: any, i: number) => (
                <tr key={i} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                  <td className="py-4 font-medium">{v.vendedor} {v.apellido}</td>
                  <td className="py-4">{v.cantidad_eventos}</td>
                  <td className="py-4 font-bold text-blue-600">${v.monto_total_vendido}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};