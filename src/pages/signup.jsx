import React, { useState } from 'react'
import { Input } from '../components/ui/input'
import { User, Lock, Eye, EyeOff, Loader2 } from 'lucide-react'
import { Button } from '../components/ui/button'
import loginImg from '../assets/images/login.svg'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { signup } from '../redux/slices/authSlice'
import AuthShell from '../components/pages/auth/AuthShell'
import colors from '../theme/colors'

export default function Signup() {
    const [showPassword, setShowPassword] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [username, setUsername] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError(null)
        if (!email || !password || !username) {
            setError('Please fill email, username and password')
            return
        }
        setLoading(true)
        try {
            await dispatch(signup({ email, password, name: username })).unwrap()
            navigate('/')
        } catch (err) {
            setError(err || 'Signup failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <AuthShell image={loginImg} imageAlt="signup illustration" title="Create Account" subtitle="Create your account to access the dashboard">
            <form className="space-y-4" onSubmit={handleSubmit}>
                <label className="block">
                    <span className="text-sm mb-1 block font-montserrat" style={{ color: colors.text.secondary }}>Email</span>
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: colors.text.muted }}><User size={16} /></span>
                        <Input value={email} onChange={(e) => setEmail(e.target.value)} name="email" type="email" placeholder="you@example.com" className="pl-10 pr-3 text-sm bg-white/10 border-transparent focus-visible:ring-2 focus-visible:ring-blue-300" />
                    </div>
                </label>

                <label className="block">
                    <span className="text-sm mb-1 block font-montserrat" style={{ color: colors.text.secondary }}>Username</span>
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: colors.text.muted }}><User size={16} /></span>
                        <Input value={username} onChange={(e) => setUsername(e.target.value)} name="username" placeholder="Display name" className="pl-10 pr-3 text-sm bg-white/10 border-transparent focus-visible:ring-2 focus-visible:ring-blue-300" />
                    </div>
                </label>

                <label className="block">
                    <span className="text-sm mb-1 block font-montserrat" style={{ color: colors.text.secondary }}>Password</span>
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: colors.text.muted }}><Lock size={16} /></span>
                        <Input value={password} onChange={(e) => setPassword(e.target.value)} name="password" type={showPassword ? 'text' : 'password'} placeholder="password" className="pl-10 pr-10 text-sm bg-white/10 border-transparent focus-visible:ring-2 focus-visible:ring-blue-300 " />
                        <button type="button" aria-label="toggle password" onClick={() => setShowPassword(s => !s)} className="absolute right-2 top-1/2 -translate-y-1/2" style={{ color: colors.text.secondary }}>
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    </div>
                </label>

                <div>
                    <Button type="submit" disabled={loading} className={`w-full py-2.5 rounded-full font-semibold shadow-md transition-opacity disabled:opacity-70 disabled:cursor-not-allowed ${loading ? 'bg-gray-600 text-white' : 'text-white hover:opacity-95'}`} style={loading ? undefined : { backgroundColor: colors.brand.primary }}>
                        {loading ? <span className="inline-flex items-center gap-2"><Loader2 className="animate-spin h-4 w-4 text-white font-montserrat" /> Creating...</span> : 'Create Account'}
                    </Button>
                    {error && <div className="text-sm mt-2" style={{ color: colors.semantic.danger }}>{error}</div>}
                </div>
            </form>
        </AuthShell>
    )
}