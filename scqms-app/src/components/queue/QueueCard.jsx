export default function QueueCard({ queue, onSelect }) {
    return (
        <div
            onClick={() => onSelect(queue)}
            className="bg-white rounded-xl shadow p-6 cursor-pointer hover:shadow-md hover:border-blue-500 border-2 border-transparent transition"
        >
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-800">{queue.name}</h3>
                <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                    queue.is_active
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-500'
                }`}>
          {queue.is_active ? 'Active' : 'Inactive'}
        </span>
            </div>
            {queue.description && (
                <p className="text-sm text-gray-500">{queue.description}</p>
            )}
        </div>
    )
}