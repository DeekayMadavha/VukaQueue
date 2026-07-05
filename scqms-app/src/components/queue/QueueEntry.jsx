import { supabase } from '../../lib/supabase'

const statusColors = {
    waiting:   'bg-yellow-100 text-yellow-700',
    called:    'bg-blue-100 text-blue-700',
    serving:   'bg-purple-100 text-purple-700',
    completed: 'bg-green-100 text-green-700',
    skipped:   'bg-gray-100 text-gray-500',
}

export default function QueueEntry({ entry }) {
    async function updateStatus(newStatus) {
        await supabase
            .from('queue_entries')
            .update({ status: newStatus })
            .eq('id', entry.id)
    }

    return (
        <div className="bg-white rounded-lg shadow-sm p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
        <span className="text-2xl font-bold text-blue-600 w-12 text-center">
          #{entry.ticket_number}
        </span>
                <div>
                    <p className="font-medium text-gray-800">
                        {entry.patients?.full_name ?? 'Unknown'}
                    </p>
                    <p className="text-xs text-gray-400">
                        {entry.patients?.phone_number}
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-3">
        <span className={`text-xs font-medium px-3 py-1 rounded-full ${statusColors[entry.status]}`}>
          {entry.status}
        </span>
                {entry.status === 'waiting' && (
                    <button
                        onClick={() => updateStatus('called')}
                        className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition"
                    >
                        Call
                    </button>
                )}
                {entry.status === 'called' && (
                    <button
                        onClick={() => updateStatus('serving')}
                        className="text-xs bg-purple-600 text-white px-3 py-1.5 rounded-lg hover:bg-purple-700 transition"
                    >
                        Serve
                    </button>
                )}
                {entry.status === 'serving' && (
                    <button
                        onClick={() => updateStatus('completed')}
                        className="text-xs bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition"
                    >
                        Complete
                    </button>
                )}
            </div>
        </div>
    )
}