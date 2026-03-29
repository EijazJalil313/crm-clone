import { Link, useNavigate } from 'react-router-dom'
import React, { useState } from 'react'
import { Input } from '../components/ui/input'
import { User, Lock, Eye, EyeOff, Share2, Loader2 } from 'lucide-react'
import { Button } from '../components/ui/button'
import loginImg from '../assets/images/login.svg'
import { useDispatch, useSelector } from 'react-redux'
import { login } from '../redux/slices/authSlice'
import AuthShell from '../components/pages/auth/AuthShell'
import colors from '../theme/colors'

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
        <AuthShell image={loginImg} imageAlt="login illustration" title="AICRM" subtitle="Sign in to your account">
            <form
                className="space-y-4"
                onSubmit={async (e) => {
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
                }}
            >
                <label className="block">
                    <span className="text-sm mb-1 block font-montserrat" style={{ color: colors.text.secondary }}>Email</span>
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: colors.text.muted }}><User size={16} /></span>
                        <Input value={email} onChange={(e) => setEmail(e.target.value)} name="email" type="email" placeholder="you@example.com" className="pl-10 pr-3 text-sm bg-white/10 border-transparent focus-visible:ring-2 focus-visible:ring-transparent" />
                    </div>
                </label>

                <label className="block">
                    <div className="flex items-center justify-between">
                        <span className="text-sm mb-1 block font-montserrat" style={{ color: colors.text.secondary }}>Password</span>
                        <a href="#" className="text-sm hover:underline font-montserrat" style={{ color: colors.text.secondary }}>Forgot Password?</a>
                    </div>

                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: colors.text.muted }}><Lock size={16} /></span>
                        <Input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            placeholder="password"
                            className="pl-10 pr-10 text-sm bg-white/10 border-transparent focus-visible:ring-transparent"
                            style={{ ['--placeholder']: colors.text.muted }}
                        />
                        <button type="button" aria-label="toggle password" onClick={() => setShowPassword((value) => !value)} className="absolute right-2 top-1/2 -translate-y-1/2" style={{ color: colors.text.secondary }}>
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    </div>
                </label>

                <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-sm font-montserrat" style={{ color: colors.text.secondary }}>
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
                            ((auth?.status === 'loading' || localLoading)
                                ? 'bg-gray-600 text-white'
                                : 'text-white hover:opacity-95')
                        }
                        style={(auth?.status === 'loading' || localLoading) ? undefined : { backgroundColor: colors.brand.primary }}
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
                    {(submitError || auth?.error) && <div className="text-sm mt-2" style={{ color: colors.semantic.danger }}>{submitError || auth.error}</div>}
                </div>

                <div className="text-center text-sm font-montserrat" style={{ color: colors.text.secondary }}>
                    New on our Platform? <Link to="/signup" className="hover:underline font-montserrat" style={{ color: colors.brand.accentSoft }}>Create an Account</Link>
                </div>

                <div className="flex items-center gap-3 justify-center pt-2">
                    <div className="h-px bg-white/10 flex-1" />
                    <span className="text-xs font-montserrat" style={{ color: colors.text.secondary }}>or</span>
                    <div className="h-px bg-white/10 flex-1" />
                </div>

                <div className="flex items-center justify-center gap-3">
                    <Share2 size={16} className='rounded-full bg-white/5 hover:bg-white/10 p-2' />
                    <button type="button" className="p-2 rounded-full bg-white/5 hover:bg-white/10"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill={colors.text.inverse} /></svg></button>
                    <button type="button" className="p-2 rounded-full bg-white/5 hover:bg-white/10"><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill={colors.semantic.danger} /></svg></button>
                </div>
            </form>
        </AuthShell>
    )
}