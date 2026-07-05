import { useState } from 'react'
import LoginForm from '../components/auth/LoginForm'
import SignUpForm from '../components/auth/SignUpForm'

export default function LoginPage() {
    const [showLogin, setShowLogin] = useState(true)

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
            {showLogin
                ? <LoginForm onToggle={() => setShowLogin(false)} />
                : <SignUpForm onToggle={() => setShowLogin(true)} />
            }
        </div>
    )
}