import React from 'react';
import { cn } from "../lib/utils";

export default function DashboardHome() {
    const stats = [
        {
            title: "Mensajes Enviados",
            value: "12,450",
            change: "+12.5%",
            icon: "send",
            iconBg: "bg-blue-50 dark:bg-blue-500/10",
            iconColor: "text-primary",
            trendColor: "text-emerald-500",
            trendBg: "bg-emerald-50 dark:bg-emerald-500/10"
        },
        {
            title: "Tasa de Entrega",
            value: "98.5%",
            change: "+2.1%",
            icon: "check_circle",
            iconBg: "bg-purple-50 dark:bg-purple-500/10",
            iconColor: "text-purple-500",
            trendColor: "text-emerald-500",
            trendBg: "bg-emerald-50 dark:bg-emerald-500/10"
        },
        {
            title: "Tasa de Apertura",
            value: "84.2%",
            change: "+5.4%",
            icon: "visibility",
            iconBg: "bg-orange-50 dark:bg-orange-500/10",
            iconColor: "text-orange-500",
            trendColor: "text-emerald-500",
            trendBg: "bg-emerald-50 dark:bg-emerald-500/10"
        },
        {
            title: "Mensajes Fallidos",
            value: "15",
            change: "-0.5%",
            icon: "error",
            iconBg: "bg-red-50 dark:bg-red-500/10",
            iconColor: "text-red-500",
            trendColor: "text-red-500",
            trendBg: "bg-red-50 dark:bg-red-500/10"
        }
    ];

    const campaigns = [
        { name: "Promo Verano 2024", id: "#CMP-2024-001", status: "Enviando", count: "2,500 Contactos", progress: 45, date: "12/08/2023", statusColor: "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400", progressColor: "bg-primary" },
        { name: "Recordatorio Citas", id: "#CMP-2024-045", status: "Completado", count: "150 Contactos", progress: 100, date: "11/08/2023", statusColor: "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400", progressColor: "bg-emerald-500" },
        { name: "Flash Sale Agosto", id: "#CMP-2024-089", status: "Pausado", count: "5,000 Contactos", progress: 22, date: "10/08/2023", statusColor: "bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400", progressColor: "bg-amber-500" },
        { name: "Newsletter Semanal", id: "#CMP-2024-032", status: "Completado", count: "1,200 Contactos", progress: 100, date: "08/08/2023", statusColor: "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400", progressColor: "bg-emerald-500" },
        { name: "Bienvenida Clientes", id: "#CMP-2024-011", status: "Enviando", count: "300 Contactos", progress: 85, date: "05/08/2023", statusColor: "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400", progressColor: "bg-primary" }
    ];

    return (
        <div className="flex flex-col w-full max-w-[1400px] mx-auto p-4 md:p-8 gap-8">
            {/* Page Heading & Main Action */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white">Panel de Control</h2>
                    <p className="text-slate-500 dark:text-text-secondary-dark text-base">Bienvenido de nuevo. Aquí tienes el rendimiento de tus campañas hoy.</p>
                </div>
                <div className="flex gap-3">
                    <button className="hidden md:flex items-center justify-center gap-2 rounded-lg h-10 px-4 border border-slate-300 dark:border-border-dark bg-white dark:bg-card-dark hover:bg-slate-50 dark:hover:bg-[#1f2b33] text-slate-700 dark:text-white text-sm font-bold transition-all shadow-sm">
                        <span className="material-symbols-outlined text-[20px]">upload_file</span>
                        <span>Importar BD</span>
                    </button>
                    <button className="flex items-center justify-center gap-2 rounded-lg h-10 px-6 bg-primary hover:bg-blue-500 text-white text-sm font-bold shadow-lg shadow-blue-500/20 transition-all">
                        <span className="material-symbols-outlined text-[20px]">add</span>
                        <span>Crear Campaña</span>
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <div key={index} className="flex flex-col gap-4 rounded-xl p-5 bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark shadow-sm">
                        <div className="flex items-center justify-between">
                            <div className={`flex items-center justify-center size-10 rounded-lg ${stat.iconBg} ${stat.iconColor}`}>
                                <span className="material-symbols-outlined">{stat.icon}</span>
                            </div>
                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.trendColor} ${stat.trendBg}`}>{stat.change}</span>
                        </div>
                        <div>
                            <p className="text-slate-500 dark:text-text-secondary-dark text-sm font-medium">{stat.title}</p>
                            <p className="text-slate-900 dark:text-white text-2xl font-bold mt-1">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Filters & Quick Actions */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-card-light dark:bg-card-dark p-4 rounded-xl border border-border-light dark:border-border-dark shadow-sm">
                <div className="flex w-full md:w-auto flex-1 gap-4">
                    <div className="relative flex-1 max-w-sm">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                            <span className="material-symbols-outlined text-[20px]">search</span>
                        </span>
                        <input className="w-full pl-10 h-10 rounded-lg border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-[#131d23] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-primary focus:ring-1 focus:ring-primary" placeholder="Buscar campaña..." type="text" />
                    </div>
                    <div className="relative w-40 hidden sm:block">
                        <select className="w-full h-10 rounded-lg border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-[#131d23] text-sm text-slate-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary">
                            <option value="">Todos los estados</option>
                            <option value="active">Activo</option>
                            <option value="completed">Completado</option>
                            <option value="paused">Pausado</option>
                        </select>
                    </div>
                </div>
                <div className="flex gap-3 w-full md:w-auto justify-end">
                    <button className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-[20px]">filter_list</span>
                        <span>Filtros Avanzados</span>
                    </button>
                </div>
            </div>

            {/* Campaigns Table */}
            <div className="w-full overflow-hidden rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 dark:bg-[#1a262d] border-b border-border-light dark:border-border-dark">
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-[30%]">Nombre de Campaña</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-[15%]">Estado</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-[15%]">Audiencia</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-[20%]">Progreso</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider w-[10%]">Fecha</th>
                                <th className="px-6 py-4 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-right w-[10%]">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border-light dark:divide-border-dark">
                            {campaigns.map((camp, i) => (
                                <tr key={i} className="group hover:bg-slate-50 dark:hover:bg-[#1f2b33] transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-semibold text-slate-900 dark:text-white">{camp.name}</span>
                                            <span className="text-xs text-slate-500 dark:text-slate-400">ID: {camp.id}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${camp.statusColor}`}>
                                            {camp.status === 'Enviando' && (
                                                <span className="relative flex h-2 w-2">
                                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                                                </span>
                                            )}
                                            {camp.status === 'Completado' && <span className="material-symbols-outlined text-[14px]">check</span>}
                                            {camp.status === 'Pausado' && <span className="material-symbols-outlined text-[14px]">pause</span>}
                                            {camp.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">{camp.count}</td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                                                <div className={`${camp.progressColor} h-2 rounded-full`} style={{ width: `${camp.progress}%` }}></div>
                                            </div>
                                            <span className="text-xs font-medium text-slate-700 dark:text-white w-8">{camp.progress}%</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">{camp.date}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-slate-400 hover:text-primary dark:hover:text-white transition-colors">
                                            <span className="material-symbols-outlined text-[20px]">more_vert</span>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {/* Pagination */}
                <div className="px-6 py-4 border-t border-border-light dark:border-border-dark flex items-center justify-between">
                    <span className="text-sm text-slate-500 dark:text-slate-400">Mostrando 1-5 de 24 campañas</span>
                    <div className="flex items-center gap-2">
                        <button className="size-8 flex items-center justify-center rounded-lg border border-border-light dark:border-border-dark hover:bg-slate-50 dark:hover:bg-[#1f2b33] text-slate-500 dark:text-slate-400 transition-colors disabled:opacity-50">
                            <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                        </button>
                        <button className="size-8 flex items-center justify-center rounded-lg bg-primary text-white font-medium text-sm shadow-md shadow-blue-500/20">1</button>
                        <button className="h-8 w-8 flex items-center justify-center rounded-lg border border-border-light dark:border-border-dark hover:bg-slate-50 dark:hover:bg-[#1f2b33] text-slate-500 dark:text-slate-400 transition-colors">2</button>
                        <button className="h-8 w-8 flex items-center justify-center rounded-lg border border-border-light dark:border-border-dark hover:bg-slate-50 dark:hover:bg-[#1f2b33] text-slate-500 dark:text-slate-400 transition-colors">3</button>
                        <button className="size-8 flex items-center justify-center rounded-lg border border-border-light dark:border-border-dark hover:bg-slate-50 dark:hover:bg-[#1f2b33] text-slate-500 dark:text-slate-400 transition-colors">
                            <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
