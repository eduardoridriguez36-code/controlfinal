
import React, { useState, useEffect } from 'react';
import { storage } from '../services/storage';
import { geminiService } from '../services/gemini';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { 
  Users, 
  Laptop, 
  ArrowUpRight, 
  Sparkles,
  TrendingUp,
  PackageCheck
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const [insight, setInsight] = useState<string>('Cargando análisis de IA...');
  const equipment = storage.getEquipment();
  const employees = storage.getEmployees();
  const loans = storage.getLoans();

  const activeLoansCount = loans.filter(l => l.status === 'active').length;
  const availableCount = equipment.filter(e => e.status === 'Disponible').length;
  const maintenanceCount = equipment.filter(e => e.status === 'Mantenimiento').length;

  const chartData = [
    { name: 'Disponibles', value: availableCount, color: '#3b82f6' },
    { name: 'Prestados', value: activeLoansCount, color: '#10b981' },
    { name: 'Mantenimiento', value: maintenanceCount, color: '#f59e0b' },
  ].filter(d => d.value > 0);

  useEffect(() => {
    const fetchInsight = async () => {
      if (equipment.length > 0) {
        const text = await geminiService.getInventoryInsights(equipment, loans);
        setInsight(text || '');
      } else {
        setInsight("Aún no hay suficientes datos para generar un análisis detallado.");
      }
    };
    fetchInsight();
  }, []);

  const stats = [
    { label: 'Total Equipos', value: equipment.length, icon: Laptop, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Préstamos Activos', value: activeLoansCount, icon: ArrowUpRight, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'Colaboradores', value: employees.length, icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Disponibles Now', value: availableCount, icon: PackageCheck, color: 'text-amber-600', bg: 'bg-amber-100' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Vista General</h2>
          <p className="text-slate-500 font-medium">Panel de control de recursos electrónicos</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors">Exportar CSV</button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors">Generar Reporte PDF</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="text-xs font-bold text-emerald-500 flex items-center gap-1 bg-emerald-50 px-2 py-1 rounded-full">
                  <TrendingUp className="w-3 h-3" /> +2%
                </div>
              </div>
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
              <p className="text-3xl font-bold text-slate-800 mt-1">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* AI Insight Card */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden">
            <Sparkles className="absolute top-8 right-8 w-16 h-16 text-white/10" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-blue-200" />
                <span className="text-sm font-bold tracking-widest uppercase text-blue-100">AI Inventory Insight</span>
              </div>
              <div className="text-lg font-medium leading-relaxed opacity-95 whitespace-pre-line">
                {insight}
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Préstamos Recientes</h3>
            <div className="space-y-4">
              {loans.length === 0 ? (
                <p className="text-slate-400 text-center py-8">No hay préstamos registrados aún.</p>
              ) : (
                loans.slice(-5).reverse().map((loan) => (
                  <div key={loan.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-center gap-4">
                      <div className="bg-white p-2 rounded-xl shadow-sm">
                        <Laptop className="w-5 h-5 text-slate-600" />
                      </div>
                      <div>
                        {/* Fix: Access the first item's equipmentId in the items array instead of non-existent equipmentIds */}
                        <p className="text-sm font-bold text-slate-800">Cód: {loan.items[0]?.equipmentId?.slice(0, 8)}</p>
                        <p className="text-xs text-slate-500">{new Date(loan.loanDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      loan.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                    }`}>
                      {loan.status === 'active' ? 'En Uso' : 'Devuelto'}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm h-full flex flex-col">
            <h3 className="text-xl font-bold text-slate-800 mb-2">Estado de Inventario</h3>
            <p className="text-sm text-slate-500 mb-8">Distribución actual de equipos</p>
            <div className="flex-1 min-h-[300px]">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      innerRadius={80}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex items-center justify-center h-full text-slate-400">Sin datos</div>
              )}
            </div>
            <div className="mt-8 space-y-4">
              {chartData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm font-medium text-slate-600">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-800">{Math.round((item.value / (equipment.length || 1)) * 100 || 0)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
