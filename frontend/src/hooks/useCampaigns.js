import { useState, useEffect } from 'react'
import { supabase, handleSupabaseError } from '../lib/supabase'

export function useCampaigns() {
    const [campaigns, setCampaigns] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    // Fetch all campaigns
    const fetchCampaigns = async () => {
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('campaigns')
                .select('*')
                .order('created_at', { ascending: false })

            if (error) throw error
            setCampaigns(data || [])
        } catch (err) {
            setError(err.message)
            console.error('Error fetching campaigns:', err)
        } finally {
            setLoading(false)
        }
    }

    // Create new campaign
    const createCampaign = async (campaignData) => {
        try {
            const { data, error } = await supabase
                .from('campaigns')
                .insert([{
                    ...campaignData,
                    created_at: new Date().toISOString()
                }])
                .select()

            if (error) throw error
            setCampaigns([data[0], ...campaigns])
            return { success: true, data: data[0] }
        } catch (err) {
            console.error('Error creating campaign:', err)
            return { success: false, error: err.message }
        }
    }

    // Update campaign
    const updateCampaign = async (id, updates) => {
        try {
            const { data, error } = await supabase
                .from('campaigns')
                .update(updates)
                .eq('id', id)
                .select()

            if (error) throw error
            setCampaigns(campaigns.map(c => c.id === id ? data[0] : c))
            return { success: true, data: data[0] }
        } catch (err) {
            console.error('Error updating campaign:', err)
            return { success: false, error: err.message }
        }
    }

    // Delete campaign
    const deleteCampaign = async (id) => {
        try {
            const { error } = await supabase
                .from('campaigns')
                .delete()
                .eq('id', id)

            if (error) throw error
            setCampaigns(campaigns.filter(c => c.id !== id))
            return { success: true }
        } catch (err) {
            console.error('Error deleting campaign:', err)
            return { success: false, error: err.message }
        }
    }

    useEffect(() => {
        fetchCampaigns()
    }, [])

    return {
        campaigns,
        loading,
        error,
        createCampaign,
        updateCampaign,
        deleteCampaign,
        refetch: fetchCampaigns
    }
}
