import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'

export default function SignUpForm({ onToggle }) {
    const { signUp } = useAuth()
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [success, setSuccess] = useState(false)
    const [loading, setLoading] = useState(false)

    async function handleSubmit(e) {
        e.preventDefault()
        setLoading(true)
        setError('')

        const { error } = await signUp(email, password, fullName)
        if (error) {
            setError(error.message)
        } else {
            setSuccess(true)
        }
        setLoading(false)
    }

    if (success) {
        return (
            <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md text-center">
                <div className="text-4xl mb-4">✅</div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">Check your email</h2>
                <p className="text-gray-500 text-sm">
                    We sent a confirmation link to <strong>{email}</strong>.
                    Click it to activate your account then sign in.
                </p>
                <button
                    onClick={onToggle}
                    className="mt-6 text-blue-600 text-sm font-medium hover:underline"
                >
                    Back to sign in
                </button>
            </div>
        )
    }

    return (
        <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
            <h2 className="text-2xl font-bold text-blue-600 mb-1">Create account</h2>
            <p className="text-gray-500 text-sm mb-6">Join VukaQueue</p>

            {error && (
                <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
                    {error}
                </div>
            )}

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full name
                    </label>
                    <input
                        type="text"
                        value={fullName}
                        onChange={e => setFullName(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Dr. Jane Doe"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email
                    </label>
                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="you@clinic.com"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Password
                    </label>
                    <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="••••••••"
                    />
                </div>
                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition disabled:opacity-50"
                >
                    {loading ? 'Creating account...' : 'Create account'}
                </button>
            </div>

            <p className="text-sm text-center text-gray-500 mt-6">
                Already have an account?{' '}
                <button onClick={onToggle} className="text-blue-600 font-medium hover:underline">
                    Sign in
                </button>
            </p>
        </div>
    )
}