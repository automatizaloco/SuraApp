import React from 'react';

export default function ChatwootBlock() {
    // Estas estadísticas vendrían de la API de Chatwoot en producción
    const stats = {
        connected: true,
        instance: "soporte-ventas-latam",
        lastSync: "Hace 2 min",
        messagesSent: 1240,
        responseRate: 85,
        activeConversations: 12,
        apiStatus: "Active"
    };

    const handleOpenChatwoot = () => {
        // Aquí iría la URL de tu servidor Chatwoot
        window.open('https://chatwootsura.automatizalo.co', '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-border-dark shadow-sm overflow-hidden">
            {/* Header */}
            <div className="p-6 border-b border-slate-200 dark:border-border-dark">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                            <span className="material-symbols-outlined text-white text-2xl">forum</span>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Chatwoot</h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Gestión de conversaciones</p>
                        </div>
                    </div>
                    {stats.connected ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 text-xs font-medium border border-green-200 dark:border-green-500/20">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                            Conectado
                        </span>
                    ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 dark:bg-red-500/10 text-red-700 dark:text-red-400 text-xs font-medium border border-red-200 dark:border-red-500/20">
                            <span className="w-2 h-2 rounded-full bg-red-500"></span>
                            Desconectado
                        </span>
                    )}
                </div>

                {stats.connected && (
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="material-symbols-outlined text-[14px]">cloud</span>
                        <span>Instancia: <span className="font-medium text-slate-700 dark:text-slate-300">{stats.instance}</span></span>
                        <span>•</span>
                        <span>Última sincronización: {stats.lastSync}</span>
                    </div>
                )}
            </div>

            {/* Stats Grid */}
            {stats.connected && (
                <div className="p-6 grid grid-cols-2 gap-4">
                    <div className="bg-slate-50 dark:bg-background-dark rounded-lg p-4 border border-slate-200 dark:border-border-dark">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-500/10 flex items-center justify-center">
                                <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[18px]">send</span>
                            </div>
                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Mensajes</span>
                        </div>
                        <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.messagesSent.toLocaleString()}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Enviados este mes</p>
                    </div>

                    <div className="bg-slate-50 dark:bg-background-dark rounded-lg p-4 border border-slate-200 dark:border-border-dark">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-500/10 flex items-center justify-center">
                                <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-[18px]">trending_up</span>
                            </div>
                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Respuesta</span>
                        </div>
                        <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.responseRate}%</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Tasa promedio</p>
                    </div>

                    <div className="bg-slate-50 dark:bg-background-dark rounded-lg p-4 border border-slate-200 dark:border-border-dark">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-500/10 flex items-center justify-center">
                                <span className="material-symbols-outlined text-purple-600 dark:text-purple-400 text-[18px]">chat</span>
                            </div>
                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Activas</span>
                        </div>
                        <p className="text-2xl font-bold text-slate-900 dark:text-white">{stats.activeConversations}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Conversaciones</p>
                    </div>

                    <div className="bg-slate-50 dark:bg-background-dark rounded-lg p-4 border border-slate-200 dark:border-border-dark">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center">
                                <span className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-[18px]">api</span>
                            </div>
                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Estado API</span>
                        </div>
                        <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{stats.apiStatus}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Operacional</p>
                    </div>
                </div>
            )}

            {/* Actions */}
            <div className="p-6 bg-slate-50 dark:bg-background-dark border-t border-slate-200 dark:border-border-dark space-y-3">
                <button
                    onClick={handleOpenChatwoot}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg shadow-lg shadow-blue-500/25 transition-all active:scale-[0.98]"
                >
                    <span className="material-symbols-outlined">open_in_new</span>
                    Abrir Chatwoot Completo
                </button>

                {stats.connected && (
                    <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white dark:bg-card-dark hover:bg-slate-50 dark:hover:bg-card-darker text-slate-700 dark:text-slate-300 font-medium rounded-lg border border-slate-300 dark:border-border-dark transition-colors">
                        <span className="material-symbols-outlined text-[20px]">refresh</span>
                        Sincronizar Ahora
                    </button>
                )}

                {!stats.connected && (
                    <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white dark:bg-card-dark hover:bg-slate-50 dark:hover:bg-card-darker text-slate-700 dark:text-slate-300 font-medium rounded-lg border border-slate-300 dark:border-border-dark transition-colors">
                        <span className="material-symbols-outlined text-[20px]">settings</span>
                        Configurar Conexión
                    </button>
                )}
            </div>

            {/* Info Footer */}
            <div className="px-6 py-3 bg-blue-50 dark:bg-blue-900/10 border-t border-blue-100 dark:border-blue-900/20">
                <div className="flex items-start gap-2 text-xs text-blue-700 dark:text-blue-400">
                    <span className="material-symbols-outlined text-[16px] mt-0.5">info</span>
                    <p>
                        Chatwoot te permite gestionar todas las conversaciones de WhatsApp en tiempo real con tu equipo de soporte.
                    </p>
                </div>
            </div>
        </div>
    );
}
