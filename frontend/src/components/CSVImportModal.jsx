import React, { useState } from 'react';
import Papa from 'papaparse';

export default function CSVImportModal({ isOpen, onClose, onImport }) {
    const [file, setFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [parsing, setParsing] = useState(false);
    const [preview, setPreview] = useState([]);
    const [error, setError] = useState(null);
    const [stats, setStats] = useState(null);
    const [progress, setProgress] = useState(0);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile && (droppedFile.type === 'text/csv' || droppedFile.name.endsWith('.csv'))) {
            handleFile(droppedFile);
        } else {
            setError('Por favor, sube un archivo CSV válido (.csv)');
        }
    };

    const handleFileInput = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            handleFile(selectedFile);
        }
    };

    const handleFile = (selectedFile) => {
        setFile(selectedFile);
        setError(null);
        setPreview([]);
        setStats(null);
        parseCSV(selectedFile);
    };

    // Mapeo flexible de columnas
    const mapColumn = (header) => {
        const lower = header.toLowerCase().trim();

        // Phone mappings
        if (lower.match(/^(phone|teléfono|telefono|celular|móvil|movil|whatsapp|número|numero)$/)) {
            return 'phone';
        }
        // Name mappings
        if (lower.match(/^(name|nombre|nombres|fullname|full_name|nombre_completo)$/)) {
            return 'name';
        }
        // Email mappings
        if (lower.match(/^(email|correo|e-mail|mail|correo_electrónico|correo_electronico)$/)) {
            return 'email';
        }
        // Segments mappings
        if (lower.match(/^(segment|segments|segmento|segmentos|grupo|grupos|etiqueta|etiquetas|tag|tags)$/)) {
            return 'segments';
        }

        return null;
    };

    const validatePhone = (phone) => {
        if (!phone) return null;
        // Remove all non-digit characters
        const cleaned = phone.toString().replace(/\D/g, '');

        // Check if it's a valid length (7-15 digits)
        if (cleaned.length >= 7 && cleaned.length <= 15) {
            // Add + prefix if not present
            return cleaned.startsWith('+') ? cleaned : `+${cleaned}`;
        }
        return null;
    };

    const parseCSV = (file) => {
        setParsing(true);
        setProgress(0);

        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            encoding: 'UTF-8',
            complete: (results) => {
                try {
                    const { data, meta } = results;

                    if (!data || data.length === 0) {
                        setError('El archivo está vacío o no contiene datos válidos');
                        setParsing(false);
                        return;
                    }

                    // Map headers automatically
                    const headerMap = {};
                    meta.fields.forEach(field => {
                        const mapped = mapColumn(field);
                        if (mapped) {
                            headerMap[field] = mapped;
                        }
                    });

                    // Check if phone column exists
                    if (!Object.values(headerMap).includes('phone')) {
                        setError('No se encontró una columna de teléfono. Columnas esperadas: phone, teléfono, celular, número');
                        setParsing(false);
                        return;
                    }

                    // Parse and validate contacts
                    const contacts = [];
                    const errors = [];

                    data.forEach((row, index) => {
                        const contact = {};
                        let originalPhone = null;

                        // Map each field
                        Object.entries(row).forEach(([originalKey, value]) => {
                            const mappedKey = headerMap[originalKey];
                            if (!mappedKey || !value) return;

                            if (mappedKey === 'phone') {
                                originalPhone = value;
                                const validatedPhone = validatePhone(value);
                                if (validatedPhone) {
                                    contact.phone = validatedPhone;
                                } else {
                                    errors.push(`Fila ${index + 2}: Teléfono inválido "${value}"`);
                                }
                            } else if (mappedKey === 'segments') {
                                // Try to parse as JSON array, fallback to split by semicolon/comma
                                try {
                                    contact.segments = JSON.parse(value);
                                } catch {
                                    contact.segments = value.split(/[;,]/).map(s => s.trim()).filter(Boolean);
                                }
                            } else {
                                contact[mappedKey] = value.trim();
                            }
                        });

                        // Only add contacts with valid phone
                        if (contact.phone) {
                            contact.status = 'pending';
                            contact.whatsapp_verified = false;
                            contacts.push(contact);
                        } else if (originalPhone) {
                            // Phone existed but was invalid
                            errors.push(`Fila ${index + 2}: Teléfono "${originalPhone}" no es válido (formato esperado: +573001234567)`);
                        }
                    });

                    if (contacts.length === 0) {
                        setError('No se encontraron contactos válidos. Verifica el formato de los teléfonos.');
                        setParsing(false);
                        return;
                    }

                    // Set stats
                    setStats({
                        total: data.length,
                        valid: contacts.length,
                        invalid: data.length - contacts.length,
                        errors: errors.slice(0, 10) // Show max 10 errors
                    });

                    // Set preview (first 5)
                    setPreview(contacts.slice(0, 5));

                    setParsing(false);
                } catch (err) {
                    setError('Error al procesar el archivo: ' + err.message);
                    setParsing(false);
                }
            },
            error: (error) => {
                setError('Error al leer el archivo: ' + error.message);
                setParsing(false);
            }
        });
    };

    const handleImport = async () => {
        if (!file || preview.length === 0) return;

        setParsing(true);
        setProgress(0);

        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            encoding: 'UTF-8',
            complete: async (results) => {
                try {
                    const { data, meta } = results;

                    // Map headers
                    const headerMap = {};
                    meta.fields.forEach(field => {
                        const mapped = mapColumn(field);
                        if (mapped) {
                            headerMap[field] = mapped;
                        }
                    });

                    // Parse all contacts
                    const contacts = [];

                    data.forEach((row) => {
                        const contact = {};

                        Object.entries(row).forEach(([originalKey, value]) => {
                            const mappedKey = headerMap[originalKey];
                            if (!mappedKey || !value) return;

                            if (mappedKey === 'phone') {
                                const validatedPhone = validatePhone(value);
                                if (validatedPhone) {
                                    contact.phone = validatedPhone;
                                }
                            } else if (mappedKey === 'segments') {
                                try {
                                    contact.segments = JSON.parse(value);
                                } catch {
                                    contact.segments = value.split(/[;,]/).map(s => s.trim()).filter(Boolean);
                                }
                            } else {
                                contact[mappedKey] = value.trim();
                            }
                        });

                        if (contact.phone) {
                            contact.status = 'pending';
                            contact.whatsapp_verified = false;
                            contacts.push(contact);
                        }
                    });

                    // Import with progress tracking
                    const batchSize = 50;
                    let imported = 0;

                    for (let i = 0; i < contacts.length; i += batchSize) {
                        const batch = contacts.slice(i, i + batchSize);
                        await onImport(batch);
                        imported += batch.length;
                        setProgress(Math.round((imported / contacts.length) * 100));
                    }

                    handleClose();
                } catch (err) {
                    setError('Error al importar: ' + err.message);
                } finally {
                    setParsing(false);
                }
            }
        });
    };

    const handleClose = () => {
        setFile(null);
        setPreview([]);
        setError(null);
        setStats(null);
        setProgress(0);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-card-dark rounded-xl max-w-3xl w-full shadow-2xl border border-slate-200 dark:border-border-dark max-h-[90vh] flex flex-col">
                {/* Header */}
                <div className="p-6 border-b border-slate-200 dark:border-border-dark flex items-center justify-between flex-shrink-0">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Importar Contactos</h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Sube un archivo CSV con tus contactos</p>
                    </div>
                    <button
                        onClick={handleClose}
                        disabled={parsing && progress > 0}
                        className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors disabled:opacity-50"
                    >
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                {/* Content - Scrollable */}
                <div className="p-6 space-y-6 overflow-y-auto flex-1">
                    {/* Upload Area */}
                    {!file && (
                        <div
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            className={`border-2 border-dashed rounded-xl p-8 transition-all ${isDragging
                                    ? 'border-primary bg-primary/5'
                                    : 'border-slate-300 dark:border-slate-600 hover:border-primary'
                                }`}
                        >
                            <div className="flex flex-col items-center gap-4">
                                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                                    <span className="material-symbols-outlined text-primary text-3xl">upload_file</span>
                                </div>
                                <div className="text-center">
                                    <p className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
                                        Arrastra tu archivo CSV aquí
                                    </p>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">
                                        o haz clic para seleccionar (Excel también funciona)
                                    </p>
                                </div>
                                <label className="cursor-pointer">
                                    <input
                                        type="file"
                                        accept=".csv,.txt"
                                        onChange={handleFileInput}
                                        className="hidden"
                                    />
                                    <span className="px-6 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-lg font-medium transition-colors inline-block">
                                        Seleccionar Archivo
                                    </span>
                                </label>
                            </div>
                        </div>
                    )}

                    {/* File Info */}
                    {file && (
                        <div className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
                            <span className="material-symbols-outlined text-green-500">description</span>
                            <div className="flex-1">
                                <p className="font-medium text-slate-900 dark:text-white">{file.name}</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {(file.size / 1024).toFixed(2)} KB
                                </p>
                            </div>
                            {!parsing && (
                                <button
                                    onClick={() => {
                                        setFile(null);
                                        setPreview([]);
                                        setStats(null);
                                        setError(null);
                                    }}
                                    className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
                                >
                                    <span className="material-symbols-outlined text-[20px]">close</span>
                                </button>
                            )}
                        </div>
                    )}

                    {/* Progress */}
                    {parsing && progress > 0 && (
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span className="font-medium text-slate-700 dark:text-slate-300">Importando contactos...</span>
                                <span className="text-primary font-bold">{progress}%</span>
                            </div>
                            <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-primary transition-all duration-300"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Error */}
                    {error && (
                        <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
                            <span className="material-symbols-outlined text-red-500">error</span>
                            <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
                        </div>
                    )}

                    {/* Stats */}
                    {stats && (
                        <div className="grid grid-cols-3 gap-4">
                            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{stats.total}</p>
                                <p className="text-xs text-blue-700 dark:text-blue-300 font-medium">Total en archivo</p>
                            </div>
                            <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                <p className="text-2xl font-bold text-green-600 dark:text-green-400">{stats.valid}</p>
                                <p className="text-xs text-green-700 dark:text-green-300 font-medium">Contactos válidos</p>
                            </div>
                            <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                                <p className="text-2xl font-bold text-red-600 dark:text-red-400">{stats.invalid}</p>
                                <p className="text-xs text-red-700 dark:text-red-300 font-medium">Errores</p>
                            </div>
                        </div>
                    )}

                    {/* Error Details */}
                    {stats && stats.errors && stats.errors.length > 0 && (
                        <details className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                            <summary className="cursor-pointer font-medium text-yellow-800 dark:text-yellow-300 flex items-center gap-2">
                                <span className="material-symbols-outlined text-[20px]">warning</span>
                                Ver errores ({stats.errors.length})
                            </summary>
                            <ul className="mt-3 space-y-1 text-sm text-yellow-700 dark:text-yellow-400 ml-7">
                                {stats.errors.map((err, i) => (
                                    <li key={i}>• {err}</li>
                                ))}
                            </ul>
                        </details>
                    )}

                    {/* Preview */}
                    {preview.length > 0 && (
                        <div>
                            <h3 className="font-semibold text-slate-900 dark:text-white mb-3">
                                Vista Previa (primeros 5 contactos)
                            </h3>
                            <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
                                <table className="w-full text-sm">
                                    <thead className="bg-slate-50 dark:bg-slate-800">
                                        <tr>
                                            <th className="p-3 text-left font-semibold">Nombre</th>
                                            <th className="p-3 text-left font-semibold">Teléfono</th>
                                            <th className="p-3 text-left font-semibold">Email</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                                        {preview.map((contact, i) => (
                                            <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                                <td className="p-3">{contact.name || '-'}</td>
                                                <td className="p-3 font-mono text-xs">{contact.phone}</td>
                                                <td className="p-3">{contact.email || '-'}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* Format Guide */}
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                        <div className="flex items-start gap-3">
                            <span className="material-symbols-outlined text-blue-500">info</span>
                            <div className="text-sm">
                                <p className="font-medium text-blue-900 dark:text-blue-300 mb-2">Formato aceptado:</p>
                                <div className="space-y-1 text-blue-700 dark:text-blue-400">
                                    <p>✓ Columnas aceptadas: <code className="bg-blue-100 dark:bg-blue-900/50 px-1 rounded text-xs">phone, teléfono, celular, nombre, email, segmentos</code></p>
                                    <p>✓ La columna de <strong>teléfono es obligatoria</strong></p>
                                    <p>✓ Formato de teléfono: <code className="bg-blue-100 dark:bg-blue-900/50 px-1 rounded text-xs">+573001234567</code> (7-15 dígitos)</p>
                                    <p>✓ Ejemplo: <code className="bg-blue-100 dark:bg-blue-900/50 px-1 rounded text-xs">phone,name,email</code></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-slate-200 dark:border-border-dark flex justify-end gap-3 flex-shrink-0">
                    <button
                        onClick={handleClose}
                        disabled={parsing && progress > 0}
                        className="px-6 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {parsing && progress > 0 ? 'Procesando...' : 'Cancelar'}
                    </button>
                    <button
                        onClick={handleImport}
                        disabled={!file || preview.length === 0 || parsing}
                        className="px-6 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        {parsing ? (
                            <>
                                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                                {progress > 0 ? `${progress}%` : 'Procesando...'}
                            </>
                        ) : (
                            <>
                                <span className="material-symbols-outlined text-[20px]">upload</span>
                                Importar {stats?.valid || 0} Contactos
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
