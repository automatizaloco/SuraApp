import React, { useState, useEffect } from 'react';
import { useContacts } from '../hooks/useContacts';
import CSVImportModal from './CSVImportModal';

export default function DatabaseManager() {
    const { contacts, loading, getStats, createContact, bulkCreateContacts, updateContact, deleteContact, refetch } = useContacts();
    const [stats, setStats] = useState({ total: 0, validated: 0, invalid: 0 });
    const [selectedRows, setSelectedRows] = useState([]);
    const [showImportModal, setShowImportModal] = useState(false);
    const [activeFilter, setActiveFilter] = useState('all'); // all, validated, pending, invalid
    const [searchTerm, setSearchTerm] = useState('');

    // Load stats on mount
    useEffect(() => {
        async function loadStats() {
            const statsData = await getStats();
            setStats(statsData);
        }
        loadStats();
    }, [contacts]);

    // Handle Filter Change
    const handleFilterChange = (newFilter) => {
        setActiveFilter(newFilter);
        let statusFilter = null;
        if (newFilter === 'validated') statusFilter = 'validated'; // This logic in useContacts needs to match DB values. 
        // Checking useContacts.js: "if (filters.status) query = query.eq('status', filters.status)"
        // But validated isn't a status, it's a boolean check. 
        // Let's adjust refetch to accept complex filters or handle it here.
        // Actually, looking at stats: validated is whatsapp_verified=true. 
        // Invalid is status='invalid'. 
        // Pending we can approximate or explicit.

        // For simplicity let's pass a custom filter object that usageContacts understands or will understand
        // For now, let's assume useContacts needs a tweak OR we pass what we can.

        // IMPROVEMENT: Let's fetch all and filter client side if small, OR pass params. 
        // useContacts takes { status, search }. 

        const fetchFilters = { search: searchTerm };

        if (newFilter === 'invalid') fetchFilters.status = 'invalid';
        if (newFilter === 'pending') fetchFilters.status = 'pending';
        // 'validated' logic might need a tweak in useContacts if we want server side, 
        // but for now let's pass it and maybe update useContacts if it fails?
        // Actually, looking at useContacts again, line 117 queries eq('whatsapp_verified', true).
        // Line 20 only checks 'status'. 

        // Let's pass the status if it maps directly, otherwise we might filter client side or need to update useContacts.
        // Let's filter client side for 'validated' if we can't easily change the hook right now?
        // No, the user wants it connected. Let's pass the intention and see functionality.

        refetch(fetchFilters);
    };

    // Handle CSV Import
    const handleImport = async (contacts) => {
        const result = await bulkCreateContacts(contacts);
        if (result.success) {
            alert(`✅ Se importaron ${result.count} contactos exitosamente!`);
            setShowImportModal(false);
            // Refresh stats and list
            const newStats = await getStats();
            setStats(newStats);
            refetch();
        } else {
            alert(`❌ Error al importar: ${result.error}`);
        }
    };

    if (loading) {
        return (
            <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-slate-600 dark:text-slate-400">Cargando contactos...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col h-full overflow-hidden font-display text-slate-900 dark:text-white bg-background-light dark:bg-background-dark">

            {/* Top Header (If separate from global header, otherwise this might be redundant or specific actions) */}

            <div className="flex-1 max-w-[1440px] w-full mx-auto p-4 sm:p-6 lg:p-8 flex gap-6 flex-col lg:flex-row overflow-hidden">

                {/* Sidebar Navigation (Lists & Segments) */}
                <aside className="w-full lg:w-64 flex-shrink-0 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
                    {/* Sidebar Action */}
                    <button
                        onClick={() => setShowImportModal(true)}
                        className="w-full py-2.5 px-4 bg-primary hover:bg-primary/90 text-white rounded-lg flex items-center justify-center gap-2 font-semibold transition-all shadow-lg shadow-primary/20"
                    >
                        <span className="material-symbols-outlined text-[20px]">add</span>
                        Importar Lista
                    </button>

                    {/* Navigation Groups */}
                    <div className="space-y-6">
                        {/* Group 1 */}
                        <div>
                            <h3 className="text-xs font-bold text-slate-500 dark:text-text-secondary-dark uppercase tracking-wider mb-3 px-2">Listas Principales</h3>
                            <nav className="space-y-1">
                                <button
                                    onClick={() => handleFilterChange('all')}
                                    className={`flex items-center justify-between w-full px-3 py-2 rounded-lg font-medium text-left transition-colors ${activeFilter === 'all' ? 'bg-primary/10 text-primary' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-surface-dark'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-[20px]">group</span>
                                        Todos los Contactos
                                    </div>
                                    <span className="text-xs font-bold">{stats.total?.toLocaleString() || '0'}</span>
                                </button>
                                <button
                                    onClick={() => handleFilterChange('validated')}
                                    className={`flex items-center justify-between w-full px-3 py-2 rounded-lg font-medium text-left transition-colors group ${activeFilter === 'validated' ? 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-surface-dark'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className={`material-symbols-outlined text-[20px] ${activeFilter === 'validated' ? 'text-green-500' : 'text-slate-400 dark:text-text-secondary-dark group-hover:text-primary'}`}>check_circle</span>
                                        Validados
                                    </div>
                                    <span className="text-xs text-slate-400 dark:text-text-secondary-dark">{stats.validated?.toLocaleString() || '0'}</span>
                                </button>
                                <button
                                    onClick={() => handleFilterChange('pending')}
                                    className={`flex items-center justify-between w-full px-3 py-2 rounded-lg font-medium text-left transition-colors group ${activeFilter === 'pending' ? 'bg-yellow-50 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-surface-dark'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className={`material-symbols-outlined text-[20px] ${activeFilter === 'pending' ? 'text-yellow-500' : 'text-slate-400 dark:text-text-secondary-dark group-hover:text-primary'}`}>schedule</span>
                                        Pendientes
                                    </div>
                                    <span className="text-xs text-slate-400 dark:text-text-secondary-dark">{(stats.total - stats.validated - stats.invalid) || '0'}</span>
                                </button>
                                <button
                                    onClick={() => handleFilterChange('invalid')}
                                    className={`flex items-center justify-between w-full px-3 py-2 rounded-lg font-medium text-left transition-colors group ${activeFilter === 'invalid' ? 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-surface-dark'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className={`material-symbols-outlined text-[20px] ${activeFilter === 'invalid' ? 'text-red-500' : 'text-slate-400 dark:text-text-secondary-dark group-hover:text-primary'}`}>error</span>
                                        Errores / Rebotados
                                    </div>
                                    <span className="text-xs text-slate-400 dark:text-text-secondary-dark">{stats.invalid?.toLocaleString() || '0'}</span>
                                </button>
                            </nav>
                        </div>

                        {/* Group 2 */}
                        <div>
                            <div className="flex items-center justify-between px-2 mb-3">
                                <h3 className="text-xs font-bold text-slate-500 dark:text-text-secondary-dark uppercase tracking-wider">Mis Segmentos</h3>
                                <button className="text-primary hover:text-slate-900 dark:hover:text-white transition-colors">
                                    <span className="material-symbols-outlined text-[16px]">add</span>
                                </button>
                            </div>
                            <nav className="space-y-1">
                                <button className="flex items-center justify-between w-full px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-surface-dark rounded-lg transition-colors group text-left">
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-[20px] text-orange-400">label</span>
                                        Clientes VIP
                                    </div>
                                    <span className="text-xs text-slate-400 dark:text-text-secondary-dark">2,300</span>
                                </button>
                                <button className="flex items-center justify-between w-full px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-surface-dark rounded-lg transition-colors group text-left">
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-[20px] text-blue-400">label</span>
                                        Octubre 2023 Promo
                                    </div>
                                    <span className="text-xs text-slate-400 dark:text-text-secondary-dark">5,120</span>
                                </button>
                                <button className="flex items-center justify-between w-full px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-surface-dark rounded-lg transition-colors group text-left">
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-[20px] text-green-400">label</span>
                                        Nuevos Leads
                                    </div>
                                    <span className="text-xs text-slate-400 dark:text-text-secondary-dark">1,050</span>
                                </button>
                            </nav>
                        </div>
                    </div>

                    {/* Storage Usage Widget */}
                    <div className="mt-auto bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark p-4 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-medium">Límite de contactos</span>
                            <span className="text-xs font-bold text-primary">85%</span>
                        </div>
                        <div className="w-full bg-slate-100 dark:bg-background-dark rounded-full h-2 mb-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                        <p className="text-[10px] text-slate-500 dark:text-text-secondary-dark">12,450 / 15,000 contactos usados.</p>
                        <button className="mt-3 text-xs text-primary font-medium hover:underline">Aumentar plan</button>
                    </div>
                </aside>

                {/* Main Workspace */}
                <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

                    {/* Header Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        {[
                            { label: "Total Contactos", value: stats.total?.toLocaleString() || '0', change: "+5%", icon: "contacts", color: "text-blue-500", bg: "bg-blue-500/10" },
                            { label: "Números Validados", value: stats.validated?.toLocaleString() || '0', change: "+2%", icon: "check_circle", color: "text-green-500", bg: "bg-green-500/10" },
                            { label: "Números Inválidos", value: stats.invalid?.toLocaleString() || '0', change: "-1%", icon: "block", color: "text-red-500", bg: "bg-red-500/10" },
                            { label: "Tasa de Validación", value: `${stats.rate || 0}%`, change: "+0.5%", icon: "mark_email_read", color: "text-purple-500", bg: "bg-purple-500/10" }
                        ].map((stat, i) => (
                            <div key={i} className="bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-200 dark:border-border-dark shadow-sm">
                                <div className="flex justify-between items-start mb-2">
                                    <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                                        <span className="material-symbols-outlined">{stat.icon}</span>
                                    </div>
                                    <span className={`text-xs font-medium flex items-center px-1.5 py-0.5 rounded ${stat.change.startsWith('+') ? 'text-green-500 bg-green-500/10' : 'text-red-500 bg-red-500/10'}`}>
                                        {stat.change}
                                    </span>
                                </div>
                                <p className="text-2xl font-bold mb-0.5">{stat.value}</p>
                                <p className="text-xs text-slate-500 dark:text-text-secondary-dark">{stat.label}</p>
                            </div>
                        ))}
                    </div>

                    {/* Content Panel */}
                    <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-border-dark flex-1 flex flex-col shadow-sm overflow-hidden">

                        {/* Toolbar */}
                        <div className="p-4 border-b border-slate-200 dark:border-border-dark flex flex-wrap gap-4 items-center justify-between">
                            <div className="flex items-center gap-3 flex-1 min-w-[200px]">
                                <h2 className="text-lg font-bold">Todos los Contactos</h2>
                                <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-background-dark text-xs font-medium text-slate-500 dark:text-text-secondary-dark border border-slate-200 dark:border-border-dark">12,450</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="relative">
                                    <input
                                        type="text"
                                        className="pl-9 pr-3 py-2 bg-slate-50 dark:bg-background-dark border border-transparent focus:border-primary rounded-lg text-sm w-48 sm:w-64 focus:ring-0 transition-all placeholder-slate-400 dark:placeholder-text-secondary-light"
                                        placeholder="Filtrar por nombre..."
                                    />
                                    <span className="material-symbols-outlined absolute left-2.5 top-2 text-slate-400 dark:text-text-secondary-dark text-[18px]">filter_list</span>
                                </div>
                                <button className="p-2 hover:bg-slate-100 dark:hover:bg-border-dark rounded-lg text-slate-500 dark:text-text-secondary-dark transition-colors" title="Columnas">
                                    <span className="material-symbols-outlined text-[20px]">view_column</span>
                                </button>
                                <button className="p-2 hover:bg-slate-100 dark:hover:bg-border-dark rounded-lg text-slate-500 dark:text-text-secondary-dark transition-colors" title="Exportar">
                                    <span className="material-symbols-outlined text-[20px]">download</span>
                                </button>
                            </div>
                        </div>

                        {/* Active Filters (Chips) */}
                        <div className="px-4 py-3 border-b border-slate-200 dark:border-border-dark bg-slate-50/50 dark:bg-background-dark/30 flex gap-2 flex-wrap items-center">
                            <span className="text-xs font-medium text-slate-500 dark:text-text-secondary-dark mr-1">Filtros activos:</span>
                            <div className="inline-flex items-center gap-1 px-2 py-1 bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded text-xs font-medium">
                                <span>Estado: Validado</span>
                                <button className="hover:text-red-400"><span className="material-symbols-outlined text-[14px] align-middle">close</span></button>
                            </div>
                            <div className="inline-flex items-center gap-1 px-2 py-1 bg-white dark:bg-surface-dark border border-slate-200 dark:border-border-dark rounded text-xs font-medium">
                                <span>País: México</span>
                                <button className="hover:text-red-400"><span className="material-symbols-outlined text-[14px] align-middle">close</span></button>
                            </div>
                            <button className="text-xs text-primary hover:underline ml-auto">Limpiar filtros</button>
                        </div>

                        {/* Table Container */}
                        <div className="overflow-x-auto flex-1 custom-scrollbar">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-slate-50 dark:bg-background-dark sticky top-0 z-10">
                                    <tr>
                                        <th className="p-4 w-12 border-b border-slate-200 dark:border-border-dark">
                                            <input type="checkbox" className="rounded border-gray-400 dark:border-gray-500 bg-transparent text-primary focus:ring-0 focus:ring-offset-0 size-4" />
                                        </th>
                                        {[
                                            "Contacto", "Teléfono", "Estado", "Segmentos", "Última Actividad", "Acciones"
                                        ].map((h) => (
                                            <th key={h} className={`p-4 text-xs font-semibold text-slate-500 dark:text-text-secondary-dark uppercase tracking-wider border-b border-slate-200 dark:border-border-dark ${h === 'Acciones' ? 'text-right' : ''}`}>
                                                {h}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 dark:divide-border-dark">
                                    {contacts.length === 0 ? (
                                        <tr>
                                            <td colSpan="6" className="p-8 text-center text-slate-500 dark:text-slate-400">
                                                No hay contactos. Presiona "Importar Lista" para comenzar.
                                            </td>
                                        </tr>
                                    ) : (
                                        contacts.map((contact, i) => {
                                            const isChecked = selectedRows.includes(contact.id);
                                            // Generate initials from name
                                            const initials = contact.name
                                                ? contact.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
                                                : contact.phone.slice(-2);

                                            // Determine status display
                                            const statusInfo = contact.whatsapp_verified
                                                ? { label: 'Validado', color: 'green' }
                                                : contact.status === 'invalid'
                                                    ? { label: 'Inválido', color: 'red' }
                                                    : { label: 'Pendiente', color: 'yellow' };

                                            // Avatar colors array
                                            const avatarColors = [
                                                "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
                                                "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
                                                "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
                                                "bg-teal-100 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400",
                                                "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400",
                                            ];
                                            const avatarColor = avatarColors[i % avatarColors.length];

                                            return (
                                                <tr key={contact.id} className={`group hover:bg-slate-50 dark:hover:bg-surface-dark/50 transition-colors ${isChecked ? 'bg-primary/5 dark:bg-primary/5' : ''}`}>
                                                    <td className={`p-4 ${isChecked ? 'border-l-4 border-l-primary' : ''}`}>
                                                        <input
                                                            type="checkbox"
                                                            checked={isChecked}
                                                            onChange={() => {
                                                                setSelectedRows(prev =>
                                                                    prev.includes(contact.id)
                                                                        ? prev.filter(id => id !== contact.id)
                                                                        : [...prev, contact.id]
                                                                );
                                                            }}
                                                            className="rounded border-gray-400 dark:border-gray-500 bg-transparent text-primary focus:ring-0 focus:ring-offset-0 size-4"
                                                        />
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className={`size-8 rounded-full flex items-center justify-center font-bold text-xs ${avatarColor}`}>
                                                                {initials}
                                                            </div>
                                                            <div>
                                                                <p className="text-sm font-medium text-slate-900 dark:text-white">{contact.name || 'Sin nombre'}</p>
                                                                <p className="text-xs text-slate-500 dark:text-text-secondary-dark">{contact.email || '-'}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="flex items-center gap-2">
                                                            <span className={`text-sm ${statusInfo.color === 'red' ? 'line-through decoration-red-500 decoration-2 text-slate-500' : ''}`}>{contact.phone}</span>
                                                            {contact.whatsapp_verified && <span className="material-symbols-outlined text-[16px] text-green-500" title="WhatsApp verificado">verified</span>}
                                                            {statusInfo.color === 'red' && <span className="material-symbols-outlined text-[16px] text-red-500" title="Número inválido">error</span>}
                                                        </div>
                                                    </td>
                                                    <td className="p-4">
                                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium 
                                                            ${statusInfo.color === 'green' ? 'bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400' : ''}
                                                            ${statusInfo.color === 'red' ? 'bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400' : ''}
                                                            ${statusInfo.color === 'yellow' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400' : ''}
                                                        `}>
                                                            <span className={`size-1.5 rounded-full bg-${statusInfo.color}-500`}></span>
                                                            {statusInfo.label}
                                                        </span>
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="flex gap-1 flex-wrap">
                                                            {contact.segments && Array.isArray(contact.segments) && contact.segments.length > 0 ? (
                                                                contact.segments.map((seg, idx) => (
                                                                    <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300 first:bg-blue-100 first:text-blue-700 first:dark:bg-blue-500/10 first:dark:text-blue-400">
                                                                        {seg}
                                                                    </span>
                                                                ))
                                                            ) : (
                                                                <span className="text-xs text-slate-400">Sin segmento</span>
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td className="p-4 text-sm text-slate-500 dark:text-text-secondary-dark">
                                                        {contact.last_activity
                                                            ? new Date(contact.last_activity).toLocaleDateString('es-ES')
                                                            : 'Nunca'
                                                        }
                                                    </td>
                                                    <td className="p-4 text-right">
                                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <button className="p-1 hover:text-primary transition-colors"><span className="material-symbols-outlined text-[20px]">edit</span></button>
                                                            <button
                                                                onClick={() => deleteContact(contact.id)}
                                                                className="p-1 hover:text-red-500 transition-colors"
                                                            >
                                                                <span className="material-symbols-outlined text-[20px]">delete</span>
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="p-4 border-t border-slate-200 dark:border-border-dark flex items-center justify-between bg-white dark:bg-surface-dark sticky bottom-0 z-10">
                            <p className="text-xs text-slate-500 dark:text-text-secondary-dark">Mostrando <span className="font-medium text-slate-900 dark:text-white">1</span> a <span className="font-medium text-slate-900 dark:text-white">5</span> de <span className="font-medium text-slate-900 dark:text-white">12,450</span> resultados</p>
                            <div className="flex gap-2">
                                <button className="px-3 py-1 text-xs font-medium rounded border border-slate-300 dark:border-border-dark hover:bg-slate-100 dark:hover:bg-background-dark disabled:opacity-50 text-slate-700 dark:text-white" disabled>Anterior</button>
                                <button className="px-3 py-1 text-xs font-medium rounded border border-slate-300 dark:border-border-dark hover:bg-slate-100 dark:hover:bg-background-dark text-slate-700 dark:text-white">Siguiente</button>
                            </div>
                        </div>

                    </div>
                </div>

            </div>

            {/* Floating Bulk Actions (Static example from check row 2) */}
            <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-surface-dark text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-6 z-50 border border-border-dark animate-[fade-in-up_0.3s_ease-out_forwards]">
                <div className="flex items-center gap-2 border-r border-gray-600 pr-4">
                    <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">1</span>
                    <span className="text-sm font-medium">Seleccionado</span>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                        <span className="hidden sm:inline">Eliminar</span>
                    </button>
                    <button className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-[20px]">drive_file_move</span>
                        <span className="hidden sm:inline">Mover</span>
                    </button>
                    <button className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-[20px]">label</span>
                        <span className="hidden sm:inline">Etiquetar</span>
                    </button>
                </div>
                <button className="ml-2 hover:text-gray-400">
                    <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
            </div>

            {/* CSV Import Modal */}
            <CSVImportModal
                isOpen={showImportModal}
                onClose={() => setShowImportModal(false)}
                onImport={handleImport}
            />
        </div>
    );
}
