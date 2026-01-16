import React, { useState } from 'react';

export default function TemplateManager() {
    const [templateName, setTemplateName] = useState("");
    const [category, setCategory] = useState("Marketing");
    const [language, setLanguage] = useState("Español");
    const [content, setContent] = useState("");
    const [buttons, setButtons] = useState([]);

    // Mock function for saving
    const handleSave = () => {
        console.log({ templateName, category, language, content });
        alert("Funcionalidad simulada: Plantilla guardada (log en consola)");
    };

    return (
        <div className="flex-1 flex flex-col h-full overflow-hidden font-display text-slate-900 dark:text-white">

            {/* Breadcrumbs & Heading (Optional wrapper if needed, but sticking to requested design inner structure) */}
            <div className="sticky top-0 z-10 bg-background-light dark:bg-background-dark/95 backdrop-blur-sm border-b border-slate-200 dark:border-border-dark px-6 py-4">
                <div className="max-w-7xl mx-auto w-full">
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2 text-sm">
                            <button className="text-slate-500 dark:text-[#9db0b9] hover:text-slate-900 dark:hover:text-white transition-colors">Inicio</button>
                            <span className="material-symbols-outlined text-sm text-slate-400">chevron_right</span>
                            <button className="text-slate-500 dark:text-[#9db0b9] hover:text-slate-900 dark:hover:text-white transition-colors">Plantillas</button>
                            <span className="material-symbols-outlined text-sm text-slate-400">chevron_right</span>
                            <span className="text-slate-900 dark:text-white font-medium">Nueva Plantilla</span>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <h1 className="text-3xl font-bold tracking-tight">Nueva Plantilla</h1>
                                <p className="text-slate-500 dark:text-[#9db0b9] text-sm mt-1">Diseña y configura tus mensajes automáticos para WhatsApp.</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <button className="px-4 py-2 rounded-lg border border-slate-300 dark:border-surface-border bg-transparent text-sm font-medium hover:bg-slate-100 dark:hover:bg-surface-border transition-colors">
                                    Cancelar
                                </button>
                                <button className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-surface-border text-slate-700 dark:text-white text-sm font-medium hover:bg-slate-300 dark:hover:bg-[#3b4b54] transition-colors flex items-center gap-2">
                                    <span className="material-symbols-outlined text-sm">save</span>
                                    Guardar Borrador
                                </button>
                                <button
                                    onClick={handleSave}
                                    className="px-6 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white text-sm font-bold shadow-lg shadow-blue-500/20 transition-all flex items-center gap-2"
                                >
                                    Enviar a Revisión
                                    <span className="material-symbols-outlined text-sm">send</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Grid */}
            <div className="flex-1 p-6 pb-20 overflow-y-auto">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">

                    {/* Left Column: Editor Form */}
                    <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">

                        {/* Configuration Card */}
                        <div className="bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-xl p-6 shadow-sm">
                            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">tune</span>
                                Configuración General
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <label className="flex flex-col gap-2">
                                    <span className="text-sm font-medium text-slate-700 dark:text-[#cfd9de]">Nombre de la plantilla</span>
                                    <input
                                        type="text"
                                        className="w-full bg-slate-50 dark:bg-[#111618] border border-slate-200 dark:border-surface-border rounded-lg px-4 py-2.5 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-[#667781] focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none"
                                        placeholder="ej. bienvenida_clientes_2024"
                                        value={templateName}
                                        onChange={(e) => setTemplateName(e.target.value)}
                                    />
                                    <span className="text-xs text-slate-400 dark:text-[#667781]">Solo minúsculas y guiones bajos.</span>
                                </label>
                                <div className="grid grid-cols-2 gap-4">
                                    <label className="flex flex-col gap-2">
                                        <span className="text-sm font-medium text-slate-700 dark:text-[#cfd9de]">Categoría</span>
                                        <div className="relative">
                                            <select
                                                className="w-full appearance-none bg-slate-50 dark:bg-[#111618] border border-slate-200 dark:border-surface-border rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none"
                                                value={category}
                                                onChange={(e) => setCategory(e.target.value)}
                                            >
                                                <option>Marketing</option>
                                                <option>Utilidad</option>
                                                <option>Autenticación</option>
                                            </select>
                                            <span className="material-symbols-outlined absolute right-3 top-2.5 text-slate-400 pointer-events-none">expand_more</span>
                                        </div>
                                    </label>
                                    <label className="flex flex-col gap-2">
                                        <span className="text-sm font-medium text-slate-700 dark:text-[#cfd9de]">Idioma</span>
                                        <div className="relative">
                                            <select
                                                className="w-full appearance-none bg-slate-50 dark:bg-[#111618] border border-slate-200 dark:border-surface-border rounded-lg px-4 py-2.5 text-slate-900 dark:text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none"
                                                value={language}
                                                onChange={(e) => setLanguage(e.target.value)}
                                            >
                                                <option>Español</option>
                                            </select>
                                            <span className="material-symbols-outlined absolute right-3 top-2.5 text-slate-400 pointer-events-none">expand_more</span>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Content Editor Card */}
                        <div className="bg-white dark:bg-card-dark border border-slate-200 dark:border-border-dark rounded-xl p-6 shadow-sm flex flex-col gap-6">
                            <h3 className="text-lg font-semibold flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">edit_note</span>
                                Contenido del Mensaje
                            </h3>

                            {/* Header Selection */}
                            <div className="flex flex-col gap-3">
                                <span className="text-sm font-medium text-slate-700 dark:text-[#cfd9de]">Encabezado (Opcional)</span>
                                <div className="flex gap-2 p-1 bg-slate-50 dark:bg-[#111618] rounded-lg border border-slate-200 dark:border-surface-border w-fit">
                                    <button className="px-4 py-1.5 rounded text-sm font-medium text-slate-900 dark:text-white bg-white dark:bg-surface-border shadow-sm">Ninguno</button>
                                    <button className="px-4 py-1.5 rounded text-sm font-medium text-slate-500 dark:text-[#9db0b9] hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-surface-border/50 transition-colors">Texto</button>
                                    <button className="px-4 py-1.5 rounded text-sm font-medium text-slate-500 dark:text-[#9db0b9] hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-surface-border/50 transition-colors">Imagen</button>
                                    <button className="px-4 py-1.5 rounded text-sm font-medium text-slate-500 dark:text-[#9db0b9] hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-surface-border/50 transition-colors">Documento</button>
                                </div>
                            </div>

                            {/* Body Text Editor */}
                            <div className="flex flex-col gap-2">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-medium text-slate-700 dark:text-[#cfd9de]">Cuerpo del mensaje</span>
                                    <span className="text-xs text-slate-400 dark:text-[#667781]">{content.length}/1024 caracteres</span>
                                </div>
                                <div className="w-full bg-slate-50 dark:bg-[#111618] border border-slate-200 dark:border-surface-border rounded-lg overflow-hidden focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                                    {/* Toolbar */}
                                    <div className="flex items-center gap-1 p-2 border-b border-slate-200 dark:border-surface-border bg-slate-100 dark:bg-[#161c20]">
                                        <button className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-surface-border text-slate-500 dark:text-[#9db0b9] hover:text-slate-900 dark:hover:text-white transition-colors" title="Negrita">
                                            <span className="material-symbols-outlined text-[20px]">format_bold</span>
                                        </button>
                                        <button className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-surface-border text-slate-500 dark:text-[#9db0b9] hover:text-slate-900 dark:hover:text-white transition-colors" title="Cursiva">
                                            <span className="material-symbols-outlined text-[20px]">format_italic</span>
                                        </button>
                                        <button className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-surface-border text-slate-500 dark:text-[#9db0b9] hover:text-slate-900 dark:hover:text-white transition-colors" title="Tachado">
                                            <span className="material-symbols-outlined text-[20px]">format_strikethrough</span>
                                        </button>
                                        <div className="w-px h-5 bg-slate-300 dark:bg-surface-border mx-1"></div>
                                        <button className="flex items-center gap-1.5 px-2 py-1.5 rounded hover:bg-slate-200 dark:hover:bg-surface-border text-slate-600 dark:text-[#9db0b9] hover:text-slate-900 dark:hover:text-white transition-colors text-xs font-medium bg-white dark:bg-[#1c2327] border border-slate-200 dark:border-surface-border" title="Insertar variable">
                                            <span className="material-symbols-outlined text-[16px]">data_array</span>
                                            Agregar Variable
                                        </button>
                                        <div className="flex-1"></div>
                                        <button className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-surface-border text-slate-500 dark:text-[#9db0b9] hover:text-slate-900 dark:hover:text-white transition-colors" title="Emoji">
                                            <span className="material-symbols-outlined text-[20px]">sentiment_satisfied</span>
                                        </button>
                                    </div>
                                    <textarea
                                        className="w-full h-40 bg-transparent border-none p-4 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-[#667781] focus:ring-0 resize-none leading-relaxed"
                                        placeholder="Escribe el contenido de tu mensaje aquí... Usa {{1}} para variables dinámicas."
                                        value={content}
                                        onChange={(e) => setContent(e.target.value)}
                                    ></textarea>
                                </div>
                            </div>

                            {/* Footer Input */}
                            <div className="flex flex-col gap-2">
                                <span className="text-sm font-medium text-slate-700 dark:text-[#cfd9de]">Pie de página (Opcional)</span>
                                <input
                                    type="text"
                                    className="w-full bg-slate-50 dark:bg-[#111618] border border-slate-200 dark:border-surface-border rounded-lg px-4 py-2.5 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-[#667781] focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none"
                                    placeholder="ej. Responde BAJA para cancelar suscripción"
                                />
                            </div>

                            {/* Buttons Configuration */}
                            <div className="flex flex-col gap-3 pt-2 border-t border-slate-200 dark:border-surface-border">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm font-medium text-slate-700 dark:text-[#cfd9de]">Botones Interactivos</span>
                                    <div className="flex gap-2">
                                        <button className="text-xs font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-1">
                                            <span className="material-symbols-outlined text-[16px]">add</span> Call to Action
                                        </button>
                                        <button className="text-xs font-medium text-primary hover:text-primary/80 transition-colors flex items-center gap-1">
                                            <span className="material-symbols-outlined text-[16px]">add</span> Quick Reply
                                        </button>
                                    </div>
                                </div>
                                {/* Empty State for Buttons */}
                                <div className="border border-dashed border-slate-200 dark:border-surface-border rounded-lg p-6 flex flex-col items-center justify-center text-center bg-slate-50 dark:bg-[#111618]/50">
                                    <div className="bg-slate-200 dark:bg-surface-border rounded-full p-2 mb-2">
                                        <span className="material-symbols-outlined text-slate-500 dark:text-[#9db0b9]">smart_button</span>
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-[#9db0b9]">No has agregado botones</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Preview */}
                    <div className="hidden lg:block lg:col-span-5 xl:col-span-4">
                        <div className="sticky top-32 flex flex-col gap-4">
                            <div className="flex items-center justify-between px-2">
                                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Vista Previa</h3>
                                <div className="flex gap-2">
                                    <span className="px-2 py-1 rounded bg-slate-200 dark:bg-[#1c2327] border border-slate-300 dark:border-surface-border text-xs text-slate-600 dark:text-[#9db0b9]">Android</span>
                                    <span className="px-2 py-1 rounded bg-transparent text-xs text-slate-500 dark:text-[#667781] hover:text-slate-700 dark:hover:text-[#9db0b9] cursor-pointer">iOS</span>
                                </div>
                            </div>

                            {/* Phone Mockup Container */}
                            <div className="relative mx-auto w-full max-w-[340px] h-[680px] bg-[#111b21] rounded-[2.5rem] border-[8px] border-[#2a3035] shadow-2xl overflow-hidden flex flex-col">

                                {/* Status Bar */}
                                <div className="h-8 bg-[#202c33] w-full flex items-center justify-between px-6 z-20">
                                    <span className="text-[10px] text-[#8696a0] font-medium">9:41</span>
                                    <div className="flex gap-1.5">
                                        <span className="material-symbols-outlined text-[10px] text-[#8696a0]">signal_cellular_alt</span>
                                        <span className="material-symbols-outlined text-[10px] text-[#8696a0]">wifi</span>
                                        <span className="material-symbols-outlined text-[10px] text-[#8696a0]">battery_full</span>
                                    </div>
                                </div>

                                {/* WhatsApp Header */}
                                <div className="h-14 bg-[#202c33] flex items-center px-3 gap-2 border-b border-[#2a3035] z-20 shadow-sm">
                                    <span className="material-symbols-outlined text-[#8696a0] text-xl">arrow_back</span>
                                    <div className="flex items-center gap-2 flex-1">
                                        <div className="bg-center bg-no-repeat bg-cover rounded-full size-9 bg-[#667781]" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB7qSOqwBYWFLT3HbW1ZxmotK7JNA-OvaXnhqv_bbC2AuUA1Ezd0ct7cYTXEoBrRrw1obr8SX1gxqkgMBC8EHoTk71M8R9IVDek1zYpAR3fKuw9T9Z2VPoMhZ4lW8ABKNHdGLZAG__0RRziRMhogmutzE_5qdz9gqNut1QF7ia4nj1dleF9lSdUPCahiYcQoMDCBeW2GvW_cmiie1yCzfiYVKDTpKHj8FWx85DK_nMg18cFCghXshfr2RCjg5_carlz16TsU-fDJf8")' }}></div>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-medium text-white leading-none">Mi Empresa</span>
                                            <span className="text-[10px] text-[#8696a0] mt-0.5">Cuenta de empresa</span>
                                        </div>
                                    </div>
                                    <span className="material-symbols-outlined text-[#8696a0] text-xl">videocam</span>
                                    <span className="material-symbols-outlined text-[#8696a0] text-xl ml-2">call</span>
                                    <span className="material-symbols-outlined text-[#8696a0] text-xl ml-2">more_vert</span>
                                </div>

                                {/* Chat Area */}
                                <div className="flex-1 whatsapp-pattern relative flex flex-col p-3 overflow-y-auto">
                                    <div className="flex justify-center mb-4 mt-2">
                                        <span className="bg-[#1c2327] text-[#8696a0] text-[10px] font-medium px-2.5 py-1 rounded-lg shadow-sm">Hoy</span>
                                    </div>

                                    <div className="bg-[#1c2327] rounded-lg p-2 mb-4 text-center shadow-sm">
                                        <p className="text-[10px] text-[#ffd279] leading-tight">
                                            <span className="material-symbols-outlined text-[10px] align-middle mr-1">lock</span>
                                            Los mensajes y las llamadas están cifrados.
                                        </p>
                                    </div>

                                    {/* Message Bubble */}
                                    <div className="self-start max-w-[90%] flex flex-col drop-shadow-sm animate-fade-in-up">
                                        <div className="bg-[#202c33] rounded-lg rounded-tl-none p-1 relative">
                                            <div className="absolute -left-2 top-0 w-0 h-0 border-t-[10px] border-t-[#202c33] border-l-[10px] border-l-transparent"></div>
                                            <div className="px-2 pt-2 pb-1">
                                                <p className="text-sm text-[#e9edef] leading-relaxed whitespace-pre-wrap font-normal">
                                                    {content || "Escribe el contenido de tu mensaje en el editor..."}
                                                </p>
                                                <p className="text-[11px] text-[#8696a0] mt-2 mb-1">Responde BAJA para cancelar suscripción</p>
                                                <div className="flex justify-end items-end gap-1 mt-1">
                                                    <span className="text-[10px] text-[#8696a0]">10:45</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-1.5 mt-1.5 w-full">
                                            <button className="w-full bg-[#202c33] rounded-lg p-2.5 text-whatsapp-green text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#2a3942] transition-colors shadow-sm">
                                                <span className="material-symbols-outlined text-lg">open_in_new</span>
                                                Ver Catálogo
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Input Bar */}
                                <div className="h-14 bg-[#202c33] flex items-center px-2 gap-2 z-20">
                                    <span className="material-symbols-outlined text-[#8696a0] text-2xl p-1">add</span>
                                    <div className="flex-1 h-9 bg-[#2a3942] rounded-lg flex items-center px-3">
                                        <span className="text-[#8696a0] text-sm">Mensaje</span>
                                    </div>
                                    <span className="material-symbols-outlined text-[#8696a0] text-2xl p-1">mic</span>
                                </div>

                                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full z-30"></div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
