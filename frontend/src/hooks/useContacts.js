import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useContacts() {
    const [contacts, setContacts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    // Fetch all contacts
    const fetchContacts = async (filters = {}) => {
        try {
            setLoading(true)
            let query = supabase
                .from('contacts')
                .select('*')
                .order('created_at', { ascending: false })

            // Apply filters
            if (filters.status === 'validated') {
                query = query.eq('whatsapp_verified', true)
            } else if (filters.status) {
                query = query.eq('status', filters.status)
            }
            if (filters.search) {
                query = query.or(`name.ilike.%${filters.search}%,phone.ilike.%${filters.search}%,email.ilike.%${filters.search}%`)
            }

            const { data, error } = await query

            if (error) throw error
            setContacts(data || [])
        } catch (err) {
            setError(err.message)
            console.error('Error fetching contacts:', err)
        } finally {
            setLoading(false)
        }
    }

    // Create new contact
    const createContact = async (contactData) => {
        try {
            const { data, error } = await supabase
                .from('contacts')
                .insert([contactData])
                .select()

            if (error) throw error
            setContacts([data[0], ...contacts])
            return { success: true, data: data[0] }
        } catch (err) {
            console.error('Error creating contact:', err)
            return { success: false, error: err.message }
        }
    }

    // Bulk create contacts (for CSV import)
    const bulkCreateContacts = async (contactsArray) => {
        try {
            const { data, error } = await supabase
                .from('contacts')
                .insert(contactsArray)
                .select()

            if (error) throw error
            setContacts([...data, ...contacts])
            return { success: true, data, count: data.length }
        } catch (err) {
            console.error('Error bulk creating contacts:', err)
            return { success: false, error: err.message }
        }
    }

    // Update contact
    const updateContact = async (id, updates) => {
        try {
            const { data, error } = await supabase
                .from('contacts')
                .update(updates)
                .eq('id', id)
                .select()

            if (error) throw error
            setContacts(contacts.map(c => c.id === id ? data[0] : c))
            return { success: true, data: data[0] }
        } catch (err) {
            console.error('Error updating contact:', err)
            return { success: false, error: err.message }
        }
    }

    // Delete contact
    const deleteContact = async (id) => {
        try {
            const { error } = await supabase
                .from('contacts')
                .delete()
                .eq('id', id)

            if (error) throw error
            setContacts(contacts.filter(c => c.id !== id))
            return { success: true }
        } catch (err) {
            console.error('Error deleting contact:', err)
            return { success: false, error: err.message }
        }
    }

    // Get contact stats
    const getStats = async () => {
        try {
            const { count: total } = await supabase
                .from('contacts')
                .select('*', { count: 'exact', head: true })

            const { count: validated } = await supabase
                .from('contacts')
                .select('*', { count: 'exact', head: true })
                .eq('whatsapp_verified', true)

            const { count: invalid } = await supabase
                .from('contacts')
                .select('*', { count: 'exact', head: true })
                .eq('status', 'invalid')

            return {
                total: total || 0,
                validated: validated || 0,
                invalid: invalid || 0,
                rate: total ? Math.round((validated / total) * 100) : 0
            }
        } catch (err) {
            console.error('Error getting contact stats:', err)
            return { total: 0, validated: 0, invalid: 0, rate: 0 }
        }
    }

    useEffect(() => {
        fetchContacts()
    }, [])

    return {
        contacts,
        loading,
        error,
        createContact,
        bulkCreateContacts,
        updateContact,
        deleteContact,
        getStats,
        refetch: fetchContacts
    }
}
