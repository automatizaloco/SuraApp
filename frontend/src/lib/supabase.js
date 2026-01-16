import { createClient } from '@supabase/supabase-js'

// Configuración de Supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
    console.error('⚠️ Faltan las credenciales de Supabase en .env.local')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        persistSession: false, // Cambia a true si implementas autenticación
    },
})

// Helper para manejar errores de Supabase
export function handleSupabaseError(error) {
    if (error) {
        console.error('Error de Supabase:', error.message)
        return { success: false, error: error.message }
    }
    return { success: true }
}
