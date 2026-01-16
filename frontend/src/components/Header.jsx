import { ChevronRight } from "lucide-react";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="container flex h-16 items-center mx-auto px-4">
                <div className="mr-8 flex items-center space-x-2">
                    {/* Logo Placeholder */}
                    <div className="h-8 w-8 rounded-full bg-sura-blue flex items-center justify-center text-white font-bold text-xs">
                        S
                    </div>
                    <span className="hidden font-bold sm:inline-block text-sura-blue text-lg">
                        SURA WhatsApp Campaign Manager
                    </span>
                </div>
                <div className="flex flex-1 items-center justify-end space-x-4">
                    {/* Mock Nav logic */}
                    <nav className="flex items-center space-x-2 text-sm font-medium">
                        <button className="text-slate-500 hover:text-sura-blue transition-colors">Documentación</button>
                        <button className="text-slate-500 hover:text-sura-blue transition-colors">Soporte</button>
                    </nav>
                    <div className="flex items-center space-x-2">
                        <button className="inline-flex h-9 items-center justify-center rounded-md bg-sura-blue px-4 py-2 text-sm font-medium text-white shadow transition-colors hover:bg-sura-dark focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
                            Ingresar
                        </button>
                    </div>
                </div>
            </div>
        </header>
    )
}
