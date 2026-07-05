import { useAuth } from '../../contexts/AuthContext'

export default function ProtectedRoute({ children }) {
    const { user } = useAuth()

    if (!user) {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                <div className="bg-white p-8 rounded-xl shadow text-center">
                    <p className="text-gray-600">Please log in to access this page.</p>
                </div>
            </div>
        )
    }

    return children
}