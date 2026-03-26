import { Link, useNavigate } from 'react-router-dom'
import React, { useState } from 'react'
import { Input } from '../components/ui/input'
import { Checkbox } from '../components/ui/checkbox'
import { User, Lock, Eye, EyeOff, Share2, Camera, Share2Icon, Loader2 } from 'lucide-react'
import { Button } from '../components/ui/button'
import loginImg from '../assets/images/login.svg'
import { useDispatch, useSelector } from 'react-redux'
import { login } from '../redux/slices/authSlice'

export default function Login() {
    const [showPassword, setShowPassword] = useState(false)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [remember, setRemember] = useState(false)
    const [localLoading, setLocalLoading] = useState(false)
    const MIN_LOADING = 500 // minimum spinner time in ms
    const [submitError, setSubmitError] = useState(null)

    const dispatch = useDispatch()
    const auth = useSelector((s) => s.auth)
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1f1144] via-[#2b1a6b] to-[#24105a] p-6">
            <div className="max-w-5xl w-full bg-white/5 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
                <div className="hidden md:flex items-center justify-center p-8 bg-[linear-gradient(90deg,#2d1b6a,rgba(45,27,106,0.6))]">
                    <img src={loginImg} alt="login illustration" className="max-w-[420px] w-full rounded-lg drop-shadow-2xl" />
                </div>


                <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </div>
                            <div>
                                <h2 className="text-white text-lg font-bold font-montserrat">AICRM</h2>
                                <p className="text-sm text-gray-300 font-montserrat">Sign in to your account</p>
                            </div>
                        </div>
                    </div>

                    <form className="space-y-4" onSubmit={async (e) => {
                        e.preventDefault()
                        setSubmitError(null)
                        setLocalLoading(true)
                        const start = Date.now()
                        try {
                            await dispatch(login({ email, password, remember })).unwrap()
                            navigate('/dashboard')
                        } catch (err) {
                            setSubmitError(err?.message || 'Login failed')
                        } finally {
                            const elapsed = Date.now() - start
                            const remaining = Math.max(0, MIN_LOADING - elapsed)
                            setTimeout(() => setLocalLoading(false), remaining)
                        }
                    }}>
                        <label className="block">
                            <span className="text-sm text-gray-200 mb-1 block font-montserrat">Email</span>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><User size={16} /></span>
                                <Input value={email} onChange={(e) => setEmail(e.target.value)} name="email" type="email" placeholder="you@example.com" className="pl-10 pr-3 text-sm bg-white/10 border-transparent focus-visible:ring-2 focus-visible:ring-transparent" />
                            </div>
                        </label>

                        <label className="block">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-200 mb-1 block font-montserrat">Password</span>
                                <a href="#" className="text-sm text-[#E5E7EB] hover:underline font-montserrat">Forgot Password?</a>
                            </div>

                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><Lock size={16} /></span>
                                <Input
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="password"
                                    className="pl-10 pr-10 placeholder-[#C7D2FE] text-sm bg-white/10 border-transparent  focus-visible:ring-transparent"
                                />
                                <button type="button" aria-label="toggle password" onClick={() => setShowPassword(s => !s)} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-300">
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </label>

                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 text-sm text-gray-200 font-montserrat">
                                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="w-4 h-4 rounded bg-white/5" />
                                Remember Me
                            </label>
                        </div>

                        <div>
                            <Button
                                type="submit"
                                disabled={auth?.status === 'loading' || localLoading}
                                className={
                                    `w-full py-2.5 rounded-full font-semibold shadow-md transition-opacity disabled:opacity-70 disabled:cursor-not-allowed ` +
                                    (auth?.status === 'loading' || localLoading
                                        ? 'bg-gray-600 text-white'
                                        : 'bg-[#f59e0b] text-white hover:opacity-95')
                                }
                            >
                                {(auth?.status === 'loading' || localLoading) ? (
                                    <span className="inline-flex items-center gap-2 font-montserrat">
                                        <Loader2 className="animate-spin h-4 w-4 text-white font-montserrat" />
                                        Signing in...
                                    </span>
                                ) : (
                                    'Sign In'
                                )}
                            </Button>
                            {(submitError || auth?.error) && <div className="text-sm text-red-400 mt-2">{submitError || auth.error}</div>}
                        </div>

                        <div className="text-center text-sm text-gray-300 font-montserrat ">
                            New on our Platform? <a href="#" className="text-blue-300 hover:underline font-montserrat">Create an Account</a>
                        </div>

                        <div className="flex items-center gap-3 justify-center pt-2">
                            <div className="h-px bg-white/10 flex-1" />
                            <span className="text-xs text-gray-300 font-montserrat">or</span>
                            <div className="h-px bg-white/10 flex-1" />
                        </div>

                        <div className="flex items-center justify-center gap-3">
                            <Share2 size={16} className='rounded-full bg-white/5 hover:bg-white/10 p-2' />
                            <button type="button" className="p-2 rounded-full bg-white/5 hover:bg-white/10"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="#000" /></svg></button>
                            <button type="button" className="p-2 rounded-full bg-white/5 hover:bg-white/10"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="#ff4b4b" /></svg></button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}