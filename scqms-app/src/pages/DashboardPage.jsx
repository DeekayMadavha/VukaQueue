// import { useEffect, useState } from 'react'
// import { supabase } from '../lib/supabase'
// import { useAuth } from '../contexts/AuthContext'
// import Navbar from '../components/shared/Navbar'
// import QueueCard from '../components/queue/QueueCard'
//
// export default function DashboardPage({ onSelectQueue }) {
//     const { user } = useAuth()
//     const [queues, setQueues] = useState([])
//     const [loading, setLoading] = useState(true)
//
//     useEffect(() => {
//         async function fetchQueues() {
//             const { data, error } = await supabase
//                 .from('queues')
//                 .select('*')
//                 .order('created_at', { ascending: false })
//
//             if (!error) setQueues(data)
//             setLoading(false)
//         }
//         fetchQueues()
//     }, [])
//
//     return (
//         <div className="min-h-screen bg-gray-50">
//             <Navbar />
//             <div className="max-w-4xl mx-auto px-4 py-8">
//                 <div className="mb-8">
//                     <h2 className="text-2xl font-bold text-gray-800">
//                         Good day 👋
//                     </h2>
//                     <p className="text-gray-500 text-sm mt-1">
//                         Select a queue to manage
//                     </p>
//                 </div>
//
//                 {loading ? (
//                     <p className="text-gray-400 text-sm">Loading queues...</p>
//                 ) : queues.length === 0 ? (
//                     <div className="bg-white rounded-xl shadow p-8 text-center">
//                         <p className="text-gray-400">No queues found.</p>
//                         <p className="text-sm text-gray-400 mt-1">
//                             Go to the Admin panel to create one.
//                         </p>
//                     </div>
//                 ) : (
//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                         {queues.map(queue => (
//                             <QueueCard
//                                 key={queue.id}
//                                 queue={queue}
//                                 onSelect={onSelectQueue}
//                             />
//                         ))}
//                     </div>
//                 )}
//             </div>
//         </div>
//     )
// }

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import Navbar from '../components/shared/Navbar'
import QueueCard from '../components/queue/QueueCard'

export default function DashboardPage({ onSelectQueue, onAdmin }) {
    const { user } = useAuth()
    const [queues, setQueues] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchQueues() {
            const { data, error } = await supabase
                .from('queues')
                .select('*')
                .order('created_at', { ascending: false })

            if (!error) {
                setQueues(data)
            }

            setLoading(false)
        }

        fetchQueues()
    }, [])

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">
                            Good day 👋
                        </h2>
                        <p className="text-gray-500 text-sm mt-1">
                            Select a queue to manage
                        </p>
                    </div>

                    <button
                        onClick={onAdmin}
                        className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                        Admin Panel
                    </button>
                </div>

                {/* Content */}
                {loading ? (
                    <p className="text-gray-400 text-sm">
                        Loading queues...
                    </p>
                ) : queues.length === 0 ? (
                    <div className="bg-white rounded-xl shadow p-8 text-center">
                        <p className="text-gray-400">
                            No queues found.
                        </p>
                        <p className="text-sm text-gray-400 mt-1">
                            Go to the Admin panel to create one.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {queues.map(queue => (
                            <QueueCard
                                key={queue.id}
                                queue={queue}
                                onSelect={onSelectQueue}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}