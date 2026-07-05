import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export function useQueue(queueId) {
    const [entries, setEntries] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        if (!queueId) return

        // Fetch initial entries
        async function fetchEntries() {
            const { data, error } = await supabase
                .from('queue_entries')
                .select(`
          *,
          patients (
            full_name,
            phone_number
          )
        `)
                .eq('queue_id', queueId)
                .order('ticket_number', { ascending: true })

            if (error) {
                setError(error.message)
            } else {
                setEntries(data)
            }
            setLoading(false)
        }

        fetchEntries()

        // Subscribe to realtime changes
        const channel = supabase
            .channel(`queue-${queueId}`)
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'queue_entries',
                    filter: `queue_id=eq.${queueId}`
                },
                () => {
                    fetchEntries()
                }
            )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [queueId])

    return { entries, loading, error }
}