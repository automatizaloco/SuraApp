import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useTemplates() {
    const [templates, setTemplates] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    // Fetch all templates
    const fetchTemplates = async (filters = {}) => {
        try {
            setLoading(true)
            let query = supabase
                .from('templates')
                .select('*')
                .order('created_at', { ascending: false })

            // Apply filters
            if (filters.status) {
                query = query.eq('status', filters.status)
            }
            if (filters.category) {
                query = query.eq('category', filters.category)
            }

            const { data, error } = await query

            if (error) throw error
            setTemplates(data || [])
        } catch (err) {
            setError(err.message)
            console.error('Error fetching templates:', err)
        } finally {
            setLoading(false)
        }
    }

    // Create new template
    const createTemplate = async (templateData) => {
        try {
            const { data, error } = await supabase
                .from('templates')
                .insert([templateData])
                .select()

            if (error) throw error
            setTemplates([data[0], ...templates])
            return { success: true, data: data[0] }
        } catch (err) {
            console.error('Error creating template:', err)
            return { success: false, error: err.message }
        }
    }

    // Update template
    const updateTemplate = async (id, updates) => {
        try {
            const { data, error } = await supabase
                .from('templates')
                .update(updates)
                .eq('id', id)
                .select()

            if (error) throw error
            setTemplates(templates.map(t => t.id === id ? data[0] : t))
            return { success: true, data: data[0] }
        } catch (err) {
            console.error('Error updating template:', err)
            return { success: false, error: err.message }
        }
    }

    // Delete template
    const deleteTemplate = async (id) => {
        try {
            const { error } = await supabase
                .from('templates')
                .delete()
                .eq('id', id)

            if (error) throw error
            setTemplates(templates.filter(t => t.id !== id))
            return { success: true }
        } catch (err) {
            console.error('Error deleting template:', err)
            return { success: false, error: err.message }
        }
    }

    useEffect(() => {
        fetchTemplates()
    }, [])

    return {
        templates,
        loading,
        error,
        createTemplate,
        updateTemplate,
        deleteTemplate,
        refetch: fetchTemplates
    }
}
