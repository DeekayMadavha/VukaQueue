import { useState } from 'react'
import { supabase } from '../lib/supabase'
import Navbar from '../components/shared/Navbar'

export default function AdminPage({ onBack }) {
    const [queueName, setQueueName]         = useState('')
    const [queueDesc, setQueueDesc]         = useState('')
    const [patientName, setPatientName]     = useState('')
    const [patientPhone, setPatientPhone]   = useState('')
    const [patientId, setPatientId]         = useState('')
    const [queueId, setQueueId]             = useState('')
    const [message, setMessage]             = useState('')
    const [loading, setLoading]             = useState(false)

    async function createQueue() {
        if (!queueName) return
        setLoading(true)
        const { error } = await supabase
            .from('queues')
            .insert({ name: queueName, description: queueDesc })

        setMessage(error ? '❌ ' + error.message : '✅ Queue created!')
        setQueueName('')
        setQueueDesc('')
        setLoading(false)
    }

    async function addPatient() {
        if (!patientName || !patientPhone || !patientId || !queueId) {
            setMessage('❌ Please fill in all patient fields.')
            return
        }
        setLoading(true)

        const { data: patient, error: pError } = await supabase
            .from('patients')
            .upsert({ full_name: patientName, phone_number: patientPhone, id_number: patientId },
                { onConflict: 'id_number' })
            .select()
            .single()

        if (pError) { setMessage('❌ ' + pError.message); setLoading(false); return }

        const { data: lastEntry } = await supabase
            .from('queue_entries')
            .select('ticket_number')
            .eq('queue_id', queueId)
            .order('ticket_number', { ascending: false })
            .limit(1)
            .single()

        const nextTicket = (lastEntry?.ticket_number ?? 0) + 1

        const { error: eError } = await supabase
            .from('queue_entries')
            .insert({ queue_id: queueId, patient_id: patient.id, ticket_number: nextTicket })

        setMessage(eError ? '❌ ' + eError.message : `✅ Patient added — Ticket #${nextTicket}`)
        setPatientName(''); setPatientPhone(''); setPatientId('')
        setLoading(false)
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-2xl mx-auto px-4 py-8">
                <button
                    onClick={onBack}
                    className="text-sm text-blue-600 hover:underline mb-6"
                >
                    ← Back to dashboard
                </button>

                <h2 className="text-2xl font-bold text-gray-800 mb-8">Admin panel</h2>

                {message && (
                    <div className="mb-6 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700">
                        {message}
                    </div>
                )}

                {/* Create queue */}
                <div className="bg-white rounded-xl shadow p-6 mb-6">
                    <h3 className="font-semibold text-gray-800 mb-4">Create a queue</h3>
                    <div className="space-y-3">
                        <input
                            type="text"
                            placeholder="Queue name (e.g. General Consultation)"
                            value={queueName}
                            onChange={e => setQueueName(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                            type="text"
                            placeholder="Description (optional)"
                            value={queueDesc}
                            onChange={e => setQueueDesc(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                            onClick={createQueue}
                            disabled={loading}
                            className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition disabled:opacity-50"
                        >
                            Create queue
                        </button>
                    </div>
                </div>

                {/* Add patient to queue */}
                <div className="bg-white rounded-xl shadow p-6">
                    <h3 className="font-semibold text-gray-800 mb-4">Add patient to queue</h3>
                    <div className="space-y-3">
                        <input
                            type="text"
                            placeholder="Full name"
                            value={patientName}
                            onChange={e => setPatientName(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                            type="text"
                            placeholder="Phone number"
                            value={patientPhone}
                            onChange={e => setPatientPhone(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                            type="text"
                            placeholder="ID number"
                            value={patientId}
                            onChange={e => setPatientId(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                            type="text"
                            placeholder="Queue ID (paste from Supabase)"
                            value={queueId}
                            onChange={e => setQueueId(e.target.value)}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                            onClick={addPatient}
                            disabled={loading}
                            className="bg-green-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition disabled:opacity-50"
                        >
                            Add to queue
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}