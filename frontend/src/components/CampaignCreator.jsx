import React, { useState } from 'react';

export default function CampaignCreator() {
    const [step, setStep] = useState(3);
    const [headerImage, setHeaderImage] = useState("https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a");
    const [messageBody, setMessageBody] = useState({
        var1: "first_name",
        var2: "20%"
    });

    return (
        <div className="flex-1 flex flex-col h-full overflow-hidden relative font-display">
            {/* Top Navbar could be reused from layout or specific to this view if full screen */}

            <div className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide">
                <div className="max-w-[1200px] mx-auto pb-20">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 mb-6 text-sm">
                        <button className="text-text-secondary-dark hover:text-primary transition-colors">Dashboard</button>
                        <span className="text-text-secondary-dark">/</span>
                        <button className="text-text-secondary-dark hover:text-primary transition-colors">Campañas</button>
                        <span className="text-text-secondary-dark">/</span>
                        <span className="text-primary font-medium">Nueva Campaña</span>
                    </div>

                    {/* Page Heading */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Creación de Campaña</h1>
                        <p className="text-slate-500 dark:text-text-secondary-dark">Configura los detalles de tu envío masivo. Estás en el paso 3 de 5.</p>
                    </div>

                    {/* Stepper */}
                    <div className="w-full mb-10">
                        <div className="flex items-center justify-between w-full relative">
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 dark:bg-border-dark -z-10 rounded-full"></div>
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/2 h-1 bg-gradient-to-r from-primary to-primary/50 -z-10 rounded-full transition-all duration-500"></div>

                            {[
                                { step: 1, label: "Audiencia", status: "completed" },
                                { step: 2, label: "Plantilla", status: "completed" },
                                { step: 3, label: "Personalización", status: "active" },
                                { step: 4, label: "Programación", status: "pending" },
                                { step: 5, label: "Revisión", status: "pending" },
                            ].map((s) => (
                                <div key={s.step} className={`flex flex-col items-center gap-2 group ${s.status === 'pending' ? 'opacity-50' : ''}`}>
                                    {s.status === 'completed' ? (
                                        <div className="size-8 rounded-full bg-primary flex items-center justify-center text-white font-bold shadow-[0_0_10px_rgba(19,164,236,0.5)]">
                                            <span className="material-symbols-outlined text-lg">check</span>
                                        </div>
                                    ) : s.status === 'active' ? (
                                        <div className="size-10 rounded-full bg-background-light dark:bg-background-dark border-2 border-primary flex items-center justify-center text-primary font-bold shadow-[0_0_15px_rgba(19,164,236,0.3)] relative z-10">
                                            {s.step}
                                        </div>
                                    ) : (
                                        <div className="size-8 rounded-full bg-slate-200 dark:bg-border-dark border border-slate-300 dark:border-border-dark flex items-center justify-center text-slate-400 dark:text-text-secondary-dark font-medium">
                                            {s.step}
                                        </div>
                                    )}
                                    <span className={`text-xs md:text-sm font-medium ${s.status === 'active' ? 'text-primary uppercase' : 'text-slate-500 dark:text-text-secondary-dark'}`}>
                                        {s.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Main Grid Content */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                        {/* Left Column: Form Configuration */}
                        <div className="lg:col-span-7 flex flex-col gap-6">

                            {/* Template Info Card */}
                            <div className="bg-white dark:bg-card-dark rounded-xl p-6 border border-slate-200 dark:border-border-dark shadow-sm">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-slate-900 dark:text-white font-semibold text-lg">Plantilla Seleccionada</h3>
                                        <p className="text-slate-500 dark:text-text-secondary-dark text-sm">Esta es la estructura base de tu mensaje.</p>
                                    </div>
                                    <button className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
                                        Cambiar Plantilla
                                        <span className="material-symbols-outlined text-base">edit</span>
                                    </button>
                                </div>
                                <div className="flex items-center gap-4 bg-slate-50 dark:bg-card-darker p-4 rounded-lg border border-slate-200 dark:border-border-dark">
                                    <div className="size-12 rounded bg-primary/20 flex items-center justify-center text-primary">
                                        <span className="material-symbols-outlined">description</span>
                                    </div>
                                    <div>
                                        <p className="text-slate-900 dark:text-white font-medium">promo_verano_2024</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-500/20">
                                                Aprobada
                                            </span>
                                            <span className="text-slate-500 dark:text-text-secondary-dark text-xs">Marketing • Español</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Variable Mapping Form */}
                            <div className="bg-white dark:bg-card-dark rounded-xl p-6 border border-slate-200 dark:border-border-dark shadow-sm">
                                <h3 className="text-slate-900 dark:text-white font-semibold text-lg mb-6">Mapeo de Variables</h3>

                                {/* Header Media Input */}
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-slate-500 dark:text-text-secondary-dark mb-2">
                                        Encabezado (Imagen)
                                    </label>
                                    <div className="flex gap-2">
                                        <div className="relative flex-grow">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <span className="material-symbols-outlined text-slate-400 dark:text-text-secondary-dark">image</span>
                                            </div>
                                            <input
                                                type="text"
                                                className="block w-full pl-10 pr-3 py-2.5 border border-slate-200 dark:border-border-dark rounded-lg bg-slate-50 dark:bg-card-darker text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent sm:text-sm"
                                                placeholder="URL de la imagen"
                                                value={headerImage}
                                                onChange={(e) => setHeaderImage(e.target.value)}
                                            />
                                        </div>
                                        <button className="bg-slate-100 dark:bg-border-dark hover:bg-slate-200 dark:hover:bg-[#324048] text-slate-900 dark:text-white px-4 py-2 rounded-lg border border-slate-300 dark:border-border-dark transition-colors font-medium">
                                            Subir
                                        </button>
                                    </div>
                                    <p className="mt-1 text-xs text-slate-500 dark:text-text-secondary-light">Formatos aceptados: JPG, PNG. Máx 5MB.</p>
                                </div>

                                <hr className="border-slate-200 dark:border-border-dark mb-6" />

                                {/* Body Variables */}
                                <div className="space-y-5">
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <label className="block text-sm font-medium text-slate-900 dark:text-white">
                                                Variable {'{{1}}'} <span className="text-slate-500 dark:text-text-secondary-dark font-normal">- Nombre del Cliente</span>
                                            </label>
                                            <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">Cuerpo del mensaje</span>
                                        </div>
                                        <select
                                            className="block w-full px-3 py-2.5 border border-slate-200 dark:border-border-dark rounded-lg bg-slate-50 dark:bg-card-darker text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent sm:text-sm"
                                            value="Columna: first_name"
                                            onChange={() => { }}
                                        >
                                            <option>Seleccionar columna de la base de datos...</option>
                                            <option>Columna: first_name</option>
                                            <option>Columna: full_name</option>
                                            <option>Texto estático</option>
                                        </select>
                                    </div>
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <label className="block text-sm font-medium text-slate-900 dark:text-white">
                                                Variable {'{{2}}'} <span className="text-slate-500 dark:text-text-secondary-dark font-normal">- Porcentaje de Descuento</span>
                                            </label>
                                            <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">Cuerpo del mensaje</span>
                                        </div>
                                        <div className="flex gap-2">
                                            <select className="block w-1/3 px-3 py-2.5 border border-slate-200 dark:border-border-dark rounded-lg bg-slate-50 dark:bg-card-darker text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent sm:text-sm">
                                                <option>Texto Estático</option>
                                                <option>Desde Base de Datos</option>
                                            </select>
                                            <input
                                                type="text"
                                                className="block w-2/3 px-3 py-2.5 border border-slate-200 dark:border-border-dark rounded-lg bg-slate-50 dark:bg-card-darker text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent sm:text-sm"
                                                value={messageBody.var2}
                                                onChange={(e) => setMessageBody({ ...messageBody, var2: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <hr className="border-slate-200 dark:border-border-dark my-6" />

                                {/* Button URL */}
                                <div>
                                    <div className="flex justify-between mb-2">
                                        <label className="block text-sm font-medium text-slate-900 dark:text-white">
                                            Botón 1: Ver Oferta
                                        </label>
                                        <span className="text-xs text-orange-500 bg-orange-100 dark:bg-orange-400/10 px-2 py-0.5 rounded border border-orange-200 dark:border-transparent">Llamada a la acción</span>
                                    </div>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <span className="text-slate-400 dark:text-text-secondary-dark text-sm">https://miweb.com/oferta/</span>
                                        </div>
                                        <input
                                            type="text"
                                            className="block w-full pl-[180px] pr-3 py-2.5 border border-slate-200 dark:border-border-dark rounded-lg bg-slate-50 dark:bg-card-darker text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent sm:text-sm"
                                            placeholder="código-dinámico"
                                            defaultValue="verano2024"
                                        />
                                    </div>
                                    <p className="mt-1 text-xs text-slate-500 dark:text-text-secondary-light">Sufijo URL dinámico para tracking.</p>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Preview */}
                        <div className="lg:col-span-5 sticky top-8">
                            <div className="flex flex-col items-center">
                                <h3 className="text-slate-900 dark:text-white font-medium mb-4 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-primary">smartphone</span>
                                    Vista Previa en Vivo
                                </h3>

                                {/* Phone Mockup */}
                                <div className="relative w-[320px] h-[650px] bg-background-light dark:bg-[#111618] border-[8px] border-slate-300 dark:border-[#2c343a] rounded-[3rem] shadow-2xl overflow-hidden flex flex-col">

                                    {/* Status Bar */}
                                    <div className="bg-whatsapp-bg h-8 flex justify-between items-center px-5 text-[10px] text-gray-400 select-none z-10">
                                        <span>9:41</span>
                                        <div className="flex gap-1">
                                            <span className="material-symbols-outlined text-[14px]">signal_cellular_alt</span>
                                            <span className="material-symbols-outlined text-[14px]">wifi</span>
                                            <span className="material-symbols-outlined text-[14px]">battery_full</span>
                                        </div>
                                    </div>

                                    {/* WA Header */}
                                    <div className="bg-[#1f2c34] px-4 py-2 flex items-center gap-3 shadow-md z-10">
                                        <span className="material-symbols-outlined text-white cursor-pointer">arrow_back</span>
                                        <div
                                            className="size-9 rounded-full bg-white bg-cover bg-center"
                                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCS29fBxOP9rZr4stRji-L09B4MIOVQHk-8JOznO6WvNG2XysHSJbP_VbldDjtnnCUb8IKNhJBtySA1i9W-0Yh4DcivglnretyfeD9NGBhK9BmSh-ytSwNFDRrG94yK32qcV2jDRv4B5z2_1s2TAOjxgNGSc0bbG8bIddYIlqFuCKhh9capSYOWnhnr3aLtwkNQTPNHCW0YVsd6kIHj-uZtSPrBDs-DSwKeWySwP7Nk4VRDr3bkJH3A1VrJiT1u4Z_o2lqhNUtwmac")' }}
                                        ></div>
                                        <div className="flex-1">
                                            <h4 className="text-white text-sm font-semibold leading-tight">Mi Empresa</h4>
                                            <p className="text-gray-400 text-[10px] leading-tight">Cuenta de empresa</p>
                                        </div>
                                        <div className="flex gap-4 text-white">
                                            <span className="material-symbols-outlined text-[20px]">videocam</span>
                                            <span className="material-symbols-outlined text-[20px]">call</span>
                                            <span className="material-symbols-outlined text-[20px]">more_vert</span>
                                        </div>
                                    </div>

                                    {/* Chat Area */}
                                    <div className="flex-1 whatsapp-pattern relative p-3 overflow-y-auto flex flex-col gap-2">
                                        {/* Date Badge */}
                                        <div className="flex justify-center my-2">
                                            <span className="bg-[#1f2c34] text-[#8696a0] text-[10px] font-medium px-2 py-1 rounded-lg shadow-sm">HOY</span>
                                        </div>

                                        {/* Encryption Notice */}
                                        <div className="flex justify-center mb-4 text-center">
                                            <div className="bg-[#1f2c34] text-[#ffd279] text-[10px] px-3 py-1.5 rounded-lg shadow-sm max-w-[90%] leading-snug flex items-center gap-1">
                                                <span className="material-symbols-outlined text-[10px] fill-current">lock</span>
                                                Los mensajes están cifrados.
                                            </div>
                                        </div>

                                        {/* Message Bubble */}
                                        <div className="self-start max-w-[90%] bg-[#202c33] rounded-lg rounded-tl-none p-1 shadow-sm relative group animate-[fade-in-up_0.3s_ease-out_forwards]">
                                            {/* Header Image */}
                                            <div className="rounded-lg overflow-hidden mb-1">
                                                <div
                                                    className="w-full h-32 bg-cover bg-center"
                                                    style={{ backgroundImage: `url("${headerImage}")` }}
                                                ></div>
                                            </div>

                                            {/* Body Text */}
                                            <div className="px-2 pb-1 pt-1">
                                                <p className="text-white text-[13px] leading-snug">
                                                    Hola <strong>Carlos</strong>, 👋<br /><br />
                                                    ¡El verano ha llegado y con él nuestras mejores ofertas! ☀️<br /><br />
                                                    Disfruta de un <strong>{messageBody.var2}</strong> de descuento en toda nuestra tienda online. No te pierdas la oportunidad de renovar tu estilo.<br /><br />
                                                    Oferta válida hasta fin de mes.
                                                </p>
                                            </div>

                                            {/* Meta Time */}
                                            <div className="flex justify-end px-2 pb-1 gap-1 items-end">
                                                <span className="text-[#8696a0] text-[10px]">09:42</span>
                                            </div>

                                            {/* Buttons */}
                                            <div className="border-t border-[#2a3942] mt-1">
                                                <button className="w-full py-2.5 text-[#00a884] text-[13px] font-medium hover:bg-[#2a3942] flex items-center justify-center gap-2 transition-colors">
                                                    <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                                                    Ver Oferta
                                                </button>
                                            </div>
                                            <div className="border-t border-[#2a3942]">
                                                <button className="w-full py-2.5 text-[#00a884] text-[13px] font-medium hover:bg-[#2a3942] flex items-center justify-center gap-2 transition-colors">
                                                    <span className="material-symbols-outlined text-[16px]">do_not_disturb_on</span>
                                                    Dejar de recibir
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Input Bar Mockup */}
                                    <div className="bg-[#1f2c34] px-2 py-2 flex items-center gap-2 z-10">
                                        <span className="material-symbols-outlined text-[#8696a0]">add</span>
                                        <div className="flex-1 bg-[#2a3942] rounded-lg h-9 px-3 flex items-center">
                                            <span className="text-[#8696a0] text-sm">Mensaje</span>
                                        </div>
                                        <span className="material-symbols-outlined text-[#8696a0]">mic</span>
                                    </div>

                                    {/* Home Indicator */}
                                    <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white/20 rounded-full z-20"></div>
                                </div>

                                <p className="text-slate-400 text-xs mt-4 text-center max-w-[280px]">
                                    * Esta vista previa es aproximaa. La apariencia final puede variar según el dispositivo.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Actions */}
            <footer className="w-full bg-white dark:bg-card-dark border-t border-slate-200 dark:border-border-dark p-4 z-30 sticky bottom-0">
                <div className="max-w-[1200px] mx-auto flex justify-between items-center">
                    <button className="px-6 py-2.5 rounded-lg border border-slate-300 dark:border-border-dark text-slate-600 dark:text-text-secondary-dark hover:bg-slate-50 dark:hover:bg-card-darker transition-all font-medium flex items-center gap-2">
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                        Atrás
                    </button>
                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-xs text-slate-500 dark:text-text-secondary-dark">Siguiente paso:</p>
                            <p className="text-sm font-medium text-slate-900 dark:text-white">Programar Fecha de Envío</p>
                        </div>
                        <button
                            className="px-8 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-white font-bold shadow-lg shadow-primary/20 transition-all flex items-center gap-2"
                            onClick={() => alert("¡Funcionalidad simulada! Pasando a siguiente paso...")}
                        >
                            Siguiente
                            <span className="material-symbols-outlined text-lg">arrow_forward</span>
                        </button>
                    </div>
                </div>
            </footer>
        </div>
    );
}
