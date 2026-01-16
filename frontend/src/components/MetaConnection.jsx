import React, { useState } from 'react';

export default function MetaConnection() {
    return (
        <div className="flex-1 flex flex-col h-full overflow-hidden font-display text-slate-900 dark:text-white bg-background-light dark:bg-background-dark">

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:px-12">
                <div className="max-w-6xl mx-auto flex flex-col gap-8">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-sm">
                        <button className="text-slate-500 dark:text-[#9db0b9] hover:underline">Configuración</button>
                        <span className="text-slate-400 dark:text-[#556973]">/</span>
                        <span className="text-slate-900 dark:text-white font-medium">Integración WhatsApp</span>
                    </div>

                    {/* Page Header */}
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="flex flex-col gap-2 max-w-2xl">
                            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white">Conexión con Meta</h1>
                            <p className="text-slate-600 dark:text-[#9db0b9] text-base leading-relaxed">
                                Vincula tu cuenta de WhatsApp Business para gestionar tus campañas, plantillas y números. Asegúrate de tener acceso administrativo a tu cuenta de Facebook Business Manager.
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-100 dark:bg-red-500/10 px-3 py-1 text-sm font-medium text-red-600 dark:text-red-400 border border-red-200 dark:border-red-500/20">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                </span>
                                Desconectado
                            </span>
                        </div>
                    </div>

                    {/* Setup Wizard & Status Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Left Column: Status & Action */}
                        <div className="lg:col-span-2 flex flex-col gap-6">
                            {/* Token Configuration Card */}
                            <div className="rounded-xl border border-slate-200 dark:border-border-dark bg-white dark:bg-card-dark p-6 shadow-sm relative overflow-hidden group">
                                <div className="relative z-10">
                                    <h3 className="text-xl font-bold mb-2">Configuración Manual de API</h3>
                                    <p className="text-slate-500 dark:text-[#9db0b9] mb-6 max-w-lg">
                                        Ingresa tus credenciales de Meta Developer para conectar tu cuenta de WhatsApp Business.
                                    </p>

                                    <form className="flex flex-col gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Identificador del número de teléfono (Phone Number ID)
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full bg-slate-50 dark:bg-[#111618] border border-slate-200 dark:border-surface-border rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                                placeholder="ej. 109283746554321"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Identificador de la cuenta de WhatsApp Business (WABA ID)
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full bg-slate-50 dark:bg-[#111618] border border-slate-200 dark:border-surface-border rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                                placeholder="ej. 105647382910293"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                                                Token de acceso permanente
                                            </label>
                                            <div className="relative">
                                                <input
                                                    type="password"
                                                    className="w-full bg-slate-50 dark:bg-[#111618] border border-slate-200 dark:border-surface-border rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all pr-10"
                                                    placeholder="EAAG..."
                                                />
                                                <button type="button" className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                                                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                                                </button>
                                            </div>
                                            <p className="text-xs text-slate-500 mt-1">
                                                Asegúrate de que el token tenga los permisos: <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded">whatsapp_business_management</code>, <code className="bg-slate-100 dark:bg-slate-800 px-1 rounded">whatsapp_business_messaging</code>.
                                            </p>
                                        </div>

                                        <div className="pt-2">
                                            <button
                                                type="button"
                                                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold h-11 px-6 rounded-lg transition-all active:scale-[0.98] shadow-lg shadow-blue-500/20 w-full sm:w-auto"
                                            >
                                                <span className="material-symbols-outlined">save</span>
                                                Guardar Credenciales
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>

                            {/* Connection Details Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="p-4 rounded-xl border border-slate-200 dark:border-border-dark bg-white dark:bg-card-dark flex flex-col gap-3">
                                    <div className="h-10 w-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-500">
                                        <span className="material-symbols-outlined">verified_user</span>
                                    </div>
                                    <div>
                                        <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Autenticación</div>
                                        <div className="font-bold text-slate-900 dark:text-white mt-1">Pendiente</div>
                                    </div>
                                </div>
                                <div className="p-4 rounded-xl border border-slate-200 dark:border-border-dark bg-white dark:bg-card-dark flex flex-col gap-3">
                                    <div className="h-10 w-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-500">
                                        <span className="material-symbols-outlined">admin_panel_settings</span>
                                    </div>
                                    <div>
                                        <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Permisos</div>
                                        <div className="font-bold text-slate-900 dark:text-white mt-1">Sin acceso</div>
                                    </div>
                                </div>
                                <div className="p-4 rounded-xl border border-slate-200 dark:border-border-dark bg-white dark:bg-card-dark flex flex-col gap-3">
                                    <div className="h-10 w-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-500">
                                        <span className="material-symbols-outlined">signal_cellular_alt</span>
                                    </div>
                                    <div>
                                        <div className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">Calidad API</div>
                                        <div className="font-bold text-slate-900 dark:text-white mt-1">-</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Instructions/Wizard */}
                        <div className="lg:col-span-1">
                            <div className="rounded-xl border border-slate-200 dark:border-border-dark bg-white dark:bg-card-dark p-6 h-full">
                                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">format_list_numbered</span>
                                    Pasos de configuración
                                </h3>
                                <div className="relative pl-4 border-l-2 border-slate-200 dark:border-slate-700 space-y-8 ml-2">
                                    {/* Step 1 */}
                                    <div className="relative">
                                        <div className="absolute -left-[21px] top-0 h-4 w-4 rounded-full bg-primary border-4 border-white dark:border-card-dark shadow-sm"></div>
                                        <div className="flex flex-col gap-1">
                                            <span className="text-sm font-bold text-primary">Paso 1</span>
                                            <span className="font-semibold text-slate-900 dark:text-white">Conectar Cuenta de Facebook</span>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal mt-1">
                                                Autoriza a nuestra plataforma para acceder a tu WhatsApp Business Account (WABA).
                                            </p>
                                        </div>
                                    </div>
                                    {/* Step 2 */}
                                    <div className="relative">
                                        <div className="absolute -left-[21px] top-0 h-4 w-4 rounded-full bg-slate-300 dark:bg-slate-600 border-4 border-white dark:border-card-dark"></div>
                                        <div className="flex flex-col gap-1 opacity-60">
                                            <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Paso 2</span>
                                            <span className="font-semibold text-slate-900 dark:text-white">Seleccionar Portafolio</span>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal mt-1">
                                                Elige el negocio asociado a tus números de teléfono.
                                            </p>
                                        </div>
                                    </div>
                                    {/* Step 3 */}
                                    <div className="relative">
                                        <div className="absolute -left-[21px] top-0 h-4 w-4 rounded-full bg-slate-300 dark:bg-slate-600 border-4 border-white dark:border-card-dark"></div>
                                        <div className="flex flex-col gap-1 opacity-60">
                                            <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Paso 3</span>
                                            <span className="font-semibold text-slate-900 dark:text-white">Verificar Números</span>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal mt-1">
                                                Confirma los números que deseas activar para campañas.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Connected Numbers Section */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Números Conectados</h2>
                            <button className="text-sm font-medium text-primary hover:text-blue-400 flex items-center gap-1">
                                <span className="material-symbols-outlined text-lg">refresh</span>
                                Actualizar lista
                            </button>
                        </div>
                        <div className="w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-border-dark bg-white dark:bg-card-dark shadow-sm">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-slate-200 dark:border-border-dark bg-slate-50 dark:bg-[#232b31]">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold text-slate-900 dark:text-white">Número de Teléfono</th>
                                        <th className="px-6 py-4 font-semibold text-slate-900 dark:text-white">Nombre Visible</th>
                                        <th className="px-6 py-4 font-semibold text-slate-900 dark:text-white">ID de WhatsApp</th>
                                        <th className="px-6 py-4 font-semibold text-slate-900 dark:text-white">Calidad</th>
                                        <th className="px-6 py-4 font-semibold text-slate-900 dark:text-white">Estado</th>
                                        <th className="px-6 py-4 font-semibold text-slate-900 dark:text-white text-right">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 dark:divide-border-dark">
                                    {/* Example Row 1 */}
                                    <tr className="group hover:bg-slate-50 dark:hover:bg-[#232b31]/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white font-mono">+52 1 55 8765 4321</td>
                                        <td className="px-6 py-4 text-slate-600 dark:text-slate-300">Soporte Técnico</td>
                                        <td className="px-6 py-4 text-slate-500 dark:text-slate-400 font-mono text-xs">109283746554321</td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400">
                                                <span className="h-1.5 w-1.5 rounded-full bg-green-500"></span>
                                                Alta
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-slate-900 dark:text-white text-sm">Conectado</span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-slate-400 hover:text-primary dark:hover:text-white transition-colors p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700">
                                                <span className="material-symbols-outlined text-[20px]">more_vert</span>
                                            </button>
                                        </td>
                                    </tr>
                                    {/* Example Row 2 */}
                                    <tr className="group hover:bg-slate-50 dark:hover:bg-[#232b31]/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white font-mono">+52 1 81 1234 5678</td>
                                        <td className="px-6 py-4 text-slate-600 dark:text-slate-300">Ventas Mty</td>
                                        <td className="px-6 py-4 text-slate-500 dark:text-slate-400 font-mono text-xs">105647382910293</td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-400">
                                                <span className="h-1.5 w-1.5 rounded-full bg-yellow-500"></span>
                                                Media
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-slate-900 dark:text-white text-sm">Conectado</span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-slate-400 hover:text-primary dark:hover:text-white transition-colors p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700">
                                                <span className="material-symbols-outlined text-[20px]">more_vert</span>
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Footer Help */}
                    <div className="mt-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30 p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-full text-blue-600 dark:text-blue-400">
                            <span className="material-symbols-outlined">help</span>
                        </div>
                        <div className="flex-1">
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">¿Necesitas ayuda con la integración?</h4>
                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">Consulta nuestra guía sobre cómo configurar los permisos en Meta Business Suite.</p>
                        </div>
                        <button className="text-sm font-bold text-primary hover:underline whitespace-nowrap">
                            Ver documentación →
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}
