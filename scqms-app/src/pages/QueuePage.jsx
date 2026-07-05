import Navbar from '../components/shared/Navbar'
import QueueEntry from '../components/queue/QueueEntry'
import { useQueue } from '../hooks/useQueue'

export default function QueuePage({ queue, onBack }) {
    const { entries, loading } = useQueue(queue.id)

    const waiting   = entries.filter(e => e.status === 'waiting')
    const active    = entries.filter(e => ['called','serving'].includes(e.status))
    const completed = entries.filter(e => ['completed','skipped'].includes(e.status))

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-3xl mx-auto px-4 py-8">
                <button
                    onClick={onBack}
                    className="text-sm text-blue-600 hover:underline mb-6 flex items-center gap-1"
                >
                    ← Back to dashboard
                </button>

                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">{queue.name}</h2>
                    <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
            {waiting.length} waiting
          </span>
                </div>

                {loading ? (
                    <p className="text-gray-400 text-sm">Loading entries...</p>
                ) : (
                    <div className="space-y-6">
                        {active.length > 0 && (
                            <div>
                                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                                    Now serving
                                </h3>
                                <div className="space-y-2">
                                    {active.map(e => <QueueEntry key={e.id} entry={e} />)}
                                </div>
                            </div>
                        )}

                        {waiting.length > 0 && (
                            <div>
                                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                                    Waiting
                                </h3>
                                <div className="space-y-2">
                                    {waiting.map(e => <QueueEntry key={e.id} entry={e} />)}
                                </div>
                            </div>
                        )}

                        {completed.length > 0 && (
                            <div>
                                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                                    Completed
                                </h3>
                                <div className="space-y-2">
                                    {completed.map(e => <QueueEntry key={e.id} entry={e} />)}
                                </div>
                            </div>
                        )}

                        {entries.length === 0 && (
                            <div className="bg-white rounded-xl shadow p-8 text-center">
                                <p className="text-gray-400">No patients in this queue yet.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}