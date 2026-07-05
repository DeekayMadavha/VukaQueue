export default function TicketDisplay({ ticketNumber, patientName, status }) {
    return (
        <div className="bg-blue-600 text-white rounded-2xl p-8 text-center shadow-lg max-w-xs mx-auto">
            <p className="text-sm font-medium text-blue-200 mb-1">Your ticket number</p>
            <p className="text-7xl font-bold mb-4">#{ticketNumber}</p>
            <p className="text-lg font-medium">{patientName}</p>
            <div className="mt-4 bg-blue-500 rounded-xl px-4 py-2">
                <p className="text-sm text-blue-100">Status</p>
                <p className="font-semibold capitalize">{status}</p>
            </div>
        </div>
    )
}