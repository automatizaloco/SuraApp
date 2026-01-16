import React, { useState } from 'react';

export default function UserManager() {
    return (
        <div className="flex-1 flex flex-col h-full overflow-hidden font-display text-slate-900 dark:text-white bg-background-light dark:bg-background-dark">
            <div className="flex-1 overflow-y-auto p-4 md:p-8">
                <div className="flex flex-col max-w-[960px] mx-auto w-full">
                    {/* Breadcrumbs */}
                    <nav className="flex flex-wrap gap-2 mb-6 text-sm">
                        <button className="text-slate-500 dark:text-[#9db0b9] hover:text-primary transition-colors">Inicio</button>
                        <span className="text-slate-500 dark:text-[#9db0b9]">/</span>
                        <button className="text-slate-500 dark:text-[#9db0b9] hover:text-primary transition-colors">Usuarios</button>
                        <span className="text-slate-500 dark:text-[#9db0b9]">/</span>
                        <span className="text-slate-900 dark:text-white font-medium">Crear Nuevo</span>
                    </nav>

                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] mb-3">Crear Nuevo Usuario</h1>
                        <p className="text-slate-500 dark:text-[#9db0b9] text-base font-normal leading-normal max-w-2xl">
                            Complete los detalles a continuación para añadir un nuevo miembro al equipo. Configure su suscripción y método de pago para activar la cuenta.
                        </p>
                    </div>

                    {/* Form Content */}
                    <div className="bg-white dark:bg-[#182126] rounded-xl border border-slate-200 dark:border-border-dark shadow-sm overflow-hidden">
                        <div className="p-6 md:p-8 space-y-8">

                            {/* Personal Info */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <label className="flex flex-col flex-1">
                                    <p className="text-slate-900 dark:text-white text-sm font-semibold leading-normal pb-2">Nombre Completo</p>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-[#9db0b9]">
                                            <span className="material-symbols-outlined text-[20px]">person</span>
                                        </div>
                                        <input
                                            className="w-full rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-[#3b4b54] bg-slate-50 dark:bg-[#1c2327] h-12 placeholder:text-slate-400 dark:placeholder:text-[#9db0b9] pl-10 pr-4 text-base font-normal leading-normal transition-colors"
                                            placeholder="Ej. Juan Pérez"
                                        />
                                    </div>
                                </label>
                                <label className="flex flex-col flex-1">
                                    <p className="text-slate-900 dark:text-white text-sm font-semibold leading-normal pb-2">Correo Electrónico</p>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-[#9db0b9]">
                                            <span className="material-symbols-outlined text-[20px]">mail</span>
                                        </div>
                                        <input
                                            className="w-full rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-[#3b4b54] bg-slate-50 dark:bg-[#1c2327] h-12 placeholder:text-slate-400 dark:placeholder:text-[#9db0b9] pl-10 pr-4 text-base font-normal leading-normal transition-colors"
                                            placeholder="juan.perez@empresa.com"
                                            type="email"
                                        />
                                    </div>
                                </label>
                            </div>

                            {/* Role Selection */}
                            <div>
                                <p className="text-slate-900 dark:text-white text-sm font-semibold leading-normal pb-3">Asignar Rol</p>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <label className="cursor-pointer relative">
                                        <input className="peer sr-only" name="role" type="radio" value="admin" />
                                        <div className="rounded-lg border border-slate-300 dark:border-[#3b4b54] bg-slate-50 dark:bg-[#1c2327] p-4 h-full hover:border-primary/50 transition-all peer-checked:border-primary peer-checked:bg-primary/5 dark:peer-checked:bg-primary/10 peer-checked:ring-1 peer-checked:ring-primary">
                                            <div className="flex items-center gap-3 mb-2">
                                                <div className="p-2 rounded-md bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400">
                                                    <span className="material-symbols-outlined">admin_panel_settings</span>
                                                </div>
                                                <span className="text-slate-900 dark:text-white font-bold text-sm">Administrador</span>
                                            </div>
                                            <p className="text-slate-500 dark:text-[#9db0b9] text-xs leading-relaxed">Acceso total a configuración, facturación y gestión de usuarios.</p>
                                        </div>
                                        <div className="absolute top-4 right-4 text-primary opacity-0 peer-checked:opacity-100 transition-opacity">
                                            <span className="material-symbols-outlined text-xl">check_circle</span>
                                        </div>
                                    </label>
                                    <label className="cursor-pointer relative">
                                        <input defaultChecked className="peer sr-only" name="role" type="radio" value="manager" />
                                        <div className="rounded-lg border border-slate-300 dark:border-[#3b4b54] bg-slate-50 dark:bg-[#1c2327] p-4 h-full hover:border-primary/50 transition-all peer-checked:border-primary peer-checked:bg-primary/5 dark:peer-checked:bg-primary/10 peer-checked:ring-1 peer-checked:ring-primary">
                                            <div className="flex items-center gap-3 mb-2">
                                                <div className="p-2 rounded-md bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                                                    <span className="material-symbols-outlined">campaign</span>
                                                </div>
                                                <span className="text-slate-900 dark:text-white font-bold text-sm">Gestor</span>
                                            </div>
                                            <p className="text-slate-500 dark:text-[#9db0b9] text-xs leading-relaxed">Puede crear, editar y enviar campañas de mensajes masivos.</p>
                                        </div>
                                        <div className="absolute top-4 right-4 text-primary opacity-0 peer-checked:opacity-100 transition-opacity">
                                            <span className="material-symbols-outlined text-xl">check_circle</span>
                                        </div>
                                    </label>
                                    <label className="cursor-pointer relative">
                                        <input className="peer sr-only" name="role" type="radio" value="analyst" />
                                        <div className="rounded-lg border border-slate-300 dark:border-[#3b4b54] bg-slate-50 dark:bg-[#1c2327] p-4 h-full hover:border-primary/50 transition-all peer-checked:border-primary peer-checked:bg-primary/5 dark:peer-checked:bg-primary/10 peer-checked:ring-1 peer-checked:ring-primary">
                                            <div className="flex items-center gap-3 mb-2">
                                                <div className="p-2 rounded-md bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                                                    <span className="material-symbols-outlined">analytics</span>
                                                </div>
                                                <span className="text-slate-900 dark:text-white font-bold text-sm">Analista</span>
                                            </div>
                                            <p className="text-slate-500 dark:text-[#9db0b9] text-xs leading-relaxed">Acceso de solo lectura a reportes, métricas y dashboards.</p>
                                        </div>
                                        <div className="absolute top-4 right-4 text-primary opacity-0 peer-checked:opacity-100 transition-opacity">
                                            <span className="material-symbols-outlined text-xl">check_circle</span>
                                        </div>
                                    </label>
                                </div>
                            </div>

                            {/* Password */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-[#283339]">
                                <label className="flex flex-col flex-1">
                                    <p className="text-slate-900 dark:text-white text-sm font-semibold leading-normal pb-2">Contraseña</p>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-[#9db0b9]">
                                            <span className="material-symbols-outlined text-[20px]">lock</span>
                                        </div>
                                        <input
                                            className="w-full rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-[#3b4b54] bg-slate-50 dark:bg-[#1c2327] h-12 placeholder:text-slate-400 dark:placeholder:text-[#9db0b9] pl-10 pr-10 text-base font-normal leading-normal transition-colors"
                                            placeholder="••••••••"
                                            type="password"
                                        />
                                        <button className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 dark:text-[#9db0b9] hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer">
                                            <span className="material-symbols-outlined text-[20px]">visibility_off</span>
                                        </button>
                                    </div>
                                    <div className="mt-2 flex gap-2">
                                        <div className="h-1 flex-1 rounded-full bg-red-500"></div>
                                        <div className="h-1 flex-1 rounded-full bg-yellow-500"></div>
                                        <div className="h-1 flex-1 rounded-full bg-[#3b4b54]"></div>
                                        <div className="h-1 flex-1 rounded-full bg-[#3b4b54]"></div>
                                    </div>
                                    <p className="text-xs text-slate-400 dark:text-[#9db0b9] mt-1">Mínimo 8 caracteres, al menos un número.</p>
                                </label>
                                <label className="flex flex-col flex-1">
                                    <p className="text-slate-900 dark:text-white text-sm font-semibold leading-normal pb-2">Confirmar Contraseña</p>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-[#9db0b9]">
                                            <span className="material-symbols-outlined text-[20px]">lock_reset</span>
                                        </div>
                                        <input
                                            className="w-full rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-300 dark:border-[#3b4b54] bg-slate-50 dark:bg-[#1c2327] h-12 placeholder:text-slate-400 dark:placeholder:text-[#9db0b9] pl-10 pr-4 text-base font-normal leading-normal transition-colors"
                                            placeholder="••••••••"
                                            type="password"
                                        />
                                    </div>
                                </label>
                            </div>

                            {/* Subscription & Payment */}
                            <div className="pt-8 border-t border-slate-200 dark:border-[#283339]">
                                <h3 className="text-slate-900 dark:text-white text-lg font-bold mb-6">Suscripción y Pago</h3>
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                    <div className="lg:col-span-1">
                                        <div className="bg-primary/5 border border-primary/20 rounded-xl p-5 h-full">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <p className="font-bold text-slate-900 dark:text-white text-lg">Plan Pro</p>
                                                    <p className="text-sm text-slate-500 dark:text-[#6b7280]">Facturación mensual</p>
                                                </div>
                                                <span className="text-2xl font-black text-primary">$29</span>
                                            </div>
                                            <hr className="border-primary/10 my-4" />
                                            <ul className="space-y-3">
                                                <li className="flex gap-3 items-center text-sm text-slate-900 dark:text-white">
                                                    <div className="bg-green-500/10 rounded-full p-1 text-green-500 flex items-center justify-center">
                                                        <span className="material-symbols-outlined text-[16px]">check</span>
                                                    </div>
                                                    Usuarios ilimitados
                                                </li>
                                                <li className="flex gap-3 items-center text-sm text-slate-900 dark:text-white">
                                                    <div className="bg-green-500/10 rounded-full p-1 text-green-500 flex items-center justify-center">
                                                        <span className="material-symbols-outlined text-[16px]">check</span>
                                                    </div>
                                                    Campañas avanzadas
                                                </li>
                                                <li className="flex gap-3 items-center text-sm text-slate-900 dark:text-white">
                                                    <div className="bg-green-500/10 rounded-full p-1 text-green-500 flex items-center justify-center">
                                                        <span className="material-symbols-outlined text-[16px]">check</span>
                                                    </div>
                                                    Soporte prioritario 24/7
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="lg:col-span-2">
                                        <div className="bg-slate-50 dark:bg-[#1c2327] rounded-xl p-6 border border-slate-200 dark:border-[#3b4b54]">
                                            <div className="flex items-center justify-between mb-6">
                                                <p className="text-slate-900 dark:text-white font-bold">Detalles de la tarjeta</p>
                                                <div className="flex gap-2">
                                                    <span className="text-slate-400 dark:text-[#9db0b9] text-xs font-medium uppercase tracking-wider">Powered by</span>
                                                    <span className="text-[#635bff] font-bold italic tracking-tighter">stripe</span>
                                                </div>
                                            </div>
                                            <div className="space-y-4">
                                                <div className="space-y-2">
                                                    <label className="text-slate-900 dark:text-white text-xs font-semibold uppercase tracking-wide">Número de Tarjeta</label>
                                                    <div className="relative">
                                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 dark:text-[#9db0b9]">
                                                            <span className="material-symbols-outlined text-[20px]">credit_card</span>
                                                        </div>
                                                        <input
                                                            className="w-full rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#635bff]/50 border border-slate-300 dark:border-[#3b4b54] bg-white dark:bg-[#101c22] h-11 placeholder:text-slate-400 dark:placeholder:text-[#9db0b9] pl-10 pr-4 text-sm font-medium transition-colors"
                                                            placeholder="0000 0000 0000 0000"
                                                            type="text"
                                                        />
                                                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center gap-2">
                                                            <span className="material-symbols-outlined text-slate-400 dark:text-[#9db0b9]">lock</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div className="space-y-2">
                                                        <label className="text-slate-900 dark:text-white text-xs font-semibold uppercase tracking-wide">Expiración</label>
                                                        <input
                                                            className="w-full rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#635bff]/50 border border-slate-300 dark:border-[#3b4b54] bg-white dark:bg-[#101c22] h-11 placeholder:text-slate-400 dark:placeholder:text-[#9db0b9] px-4 text-sm font-medium transition-colors"
                                                            placeholder="MM / AA"
                                                            type="text"
                                                        />
                                                    </div>
                                                    <div className="space-y-2">
                                                        <label className="text-slate-900 dark:text-white text-xs font-semibold uppercase tracking-wide">CVC</label>
                                                        <div className="relative">
                                                            <input
                                                                className="w-full rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#635bff]/50 border border-slate-300 dark:border-[#3b4b54] bg-white dark:bg-[#101c22] h-11 placeholder:text-slate-400 dark:placeholder:text-[#9db0b9] px-4 text-sm font-medium transition-colors"
                                                                placeholder="123"
                                                                type="text"
                                                            />
                                                            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400 dark:text-[#9db0b9]">
                                                                <span className="material-symbols-outlined text-[18px]">help</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-slate-900 dark:text-white text-xs font-semibold uppercase tracking-wide">Titular de la tarjeta</label>
                                                    <input
                                                        className="w-full rounded-lg text-slate-900 dark:text-white focus:outline-0 focus:ring-2 focus:ring-[#635bff]/50 border border-slate-300 dark:border-[#3b4b54] bg-white dark:bg-[#101c22] h-11 placeholder:text-slate-400 dark:placeholder:text-[#9db0b9] px-4 text-sm font-medium transition-colors"
                                                        placeholder="Nombre como aparece en la tarjeta"
                                                        type="text"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Footer Buttons */}
                        <div className="px-6 py-4 md:px-8 bg-slate-50 dark:bg-[#1c2327] border-t border-slate-200 dark:border-[#283339] flex flex-col-reverse sm:flex-row justify-end gap-3">
                            <button className="flex min-w-[120px] cursor-pointer items-center justify-center rounded-lg h-10 border border-slate-300 dark:border-[#3b4b54] bg-transparent text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-[#283339] text-sm font-bold leading-normal tracking-[0.015em] transition-colors">
                                Cancelar
                            </button>
                            <button className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-lg h-10 bg-primary hover:bg-primary/90 text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em] transition-colors shadow-lg shadow-primary/20">
                                <span className="material-symbols-outlined text-[20px]">credit_card</span>
                                Pagar y Crear Usuario
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
