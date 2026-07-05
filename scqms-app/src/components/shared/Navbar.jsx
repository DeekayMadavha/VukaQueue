import { useAuth } from '../../contexts/AuthContext'

export default function Navbar() {
    const { user, signOut } = useAuth()

    return (
        <nav className="bg-blue-600 text-white px-6 py-4 flex items-center justify-between shadow-md">
            <div>
                <h1 className="text-xl font-bold">🏥 VukaQueue</h1>
                <p className="text-xs text-blue-200">Smart Clinic Queue System</p>
            </div>
            {user && (
                <div className="flex items-center gap-4">
                    <span className="text-sm text-blue-100">{user.email}</span>
                    <button
                        onClick={signOut}
                        className="bg-white text-blue-600 text-sm font-medium px-4 py-1.5 rounded-lg hover:bg-blue-50 transition"
                    >
                        Sign out
                    </button>
                </div>
            )}
        </nav>
    )
}