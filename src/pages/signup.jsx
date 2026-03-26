import React, { useState } from 'react'
import { Input } from '../components/ui/input'
import { User, Lock, Eye, EyeOff, Loader2 } from 'lucide-react'
import { Button } from '../components/ui/button'
import loginImg from '../assets/images/login.svg'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { signup } from '../redux/slices/authSlice'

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
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1f1144] via-[#2b1a6b] to-[#24105a] p-6">
            <div className="max-w-5xl w-full bg-white/5 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
                <div className="hidden md:flex items-center justify-center p-8 bg-[linear-gradient(90deg,#2d1b6a,rgba(45,27,106,0.6))]">
                    <img src={loginImg} alt="signup illustration" className="max-w-[420px] w-full h-auto rounded-lg drop-shadow-2xl" />
                </div>

                <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-[#E5E7EB] font-montserrat">Create Account</h2>
                                <p className="text-sm text-[#E5E7EB] font-montserrat">Create your account to access the dashboard</p>
                            </div>
                        </div>
                    </div>

                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <label className="block">
                            <span className="text-sm text-[#E0E7FF] mb-1 block font-montserrat">Email</span>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><User size={16} /></span>
                                <Input value={email} onChange={(e) => setEmail(e.target.value)} name="email" type="email" placeholder="you@example.com" className="pl-10 pr-3 text-sm bg-white/10 border-transparent focus-visible:ring-2 focus-visible:ring-blue-300" />
                            </div>
                        </label>

                        <label className="block">
                            <span className="text-sm text-[#E0E7FF] mb-1 block font-montserrat">Username</span>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><User size={16} /></span>
                                <Input value={username} onChange={(e) => setUsername(e.target.value)} name="username" placeholder="Display name" className="pl-10 pr-3 text-sm bg-white/10 border-transparent focus-visible:ring-2 focus-visible:ring-blue-300" />
                            </div>
                        </label>

                        <label className="block">
                            <span className="text-sm text-[#E0E7FF] mb-1 block font-montserrat">Password</span>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><Lock size={16} /></span>
                                <Input value={password} onChange={(e) => setPassword(e.target.value)} name="password" type={showPassword ? 'text' : 'password'} placeholder="password" className="pl-10 pr-10 text-sm bg-white/10 border-transparent focus-visible:ring-2 focus-visible:ring-blue-300" />
                                <button type="button" aria-label="toggle password" onClick={() => setShowPassword(s => !s)} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-300">
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </label>

                        <div>
                            <Button type="submit" disabled={loading} className={`w-full py-2.5 rounded-full font-semibold shadow-md transition-opacity disabled:opacity-70 disabled:cursor-not-allowed ${loading ? 'bg-gray-600 text-white' : 'bg-[#f59e0b]  text-white hover:opacity-95'}`}>
                                {loading ? <span className="inline-flex items-center gap-2"><Loader2 className="animate-spin h-4 w-4 text-white font-montserrat" /> Creating...</span> : 'Create Account'}
                            </Button>
                            {error && <div className="text-sm text-red-400 mt-2">{error}</div>}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}