import React from 'react';

export default function Sidebar({ activeTab, onTabChange }) {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: 'dashboard', filled: true },
        { id: 'campaigns', label: 'Campañas', icon: 'campaign' },
        { id: 'templates', label: 'Plantillas', icon: 'description' },
        { id: 'databases', label: 'Bases de Datos', icon: 'database' },
        { id: 'connection', label: 'Conexión Meta', icon: 'hub' },
        { id: 'users', label: 'Usuarios', icon: 'group_add' },
        { id: 'config', label: 'Configuración', icon: 'settings' },
    ];

    return (
        <aside className="hidden lg:flex w-72 flex-col border-r border-border-light dark:border-border-dark bg-card-light dark:bg-[#131d23]">
            <div className="flex h-full flex-col justify-between p-4">
                <div className="flex flex-col gap-6">
                    {/* User Profile / App Header */}
                    <div className="flex items-center gap-3 px-2">
                        <div
                            className="bg-center bg-no-repeat bg-cover rounded-full size-12 shadow-inner border-2 border-primary/20"
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCpPpAmF8DJ_j1GJfHt0NlyM05xUYXHls3SI3F0gLgTBM2O-zsqbet-5QSYYRLZ0cSA7Yvo-8NLu1LcjTmxxZbpiFXqBuLl7cdTqljFohx4gYG5U4ZoMsVV41JqlEDb5_0NSf2Na1s8Kvv_LBNENlI5eAllHunCqpLclSRLEW_6eVlmK0e4raiizZUtQL_HbcwsHyUXzxNv1nB8q3KyZJxK-iICtcnFdi7z_iY1j7BFRAimN2NA4AsdIgpymRsHESb4aaTi8dfy86o")' }}
                        ></div>
                        <div className="flex flex-col">
                            <h1 className="text-slate-900 dark:text-white text-base font-bold leading-tight">WhatsApp Manager</h1>
                            <p className="text-text-secondary-light dark:text-text-secondary-dark text-xs font-medium">Admin Panel</p>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex flex-col gap-2">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => onTabChange(item.id)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg group transition-colors w-full text-left
                  ${activeTab === item.id
                                        ? 'bg-primary/10 text-primary'
                                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1f2b33] hover:text-primary'}
                `}
                            >
                                <span className={`material-symbols-outlined text-[24px] ${item.filled && activeTab === item.id ? 'fill' : ''}`}>
                                    {item.icon}
                                </span>
                                <p className="text-sm font-semibold leading-normal">{item.label}</p>
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Bottom Links */}
                <div className="flex flex-col gap-2 border-t border-border-light dark:border-border-dark pt-4">
                    <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#1f2b33] hover:text-red-500 transition-colors w-full text-left">
                        <span className="material-symbols-outlined text-[24px]">logout</span>
                        <p className="text-sm font-medium leading-normal">Cerrar Sesión</p>
                    </button>
                </div>
            </div>
        </aside>
    );
}
