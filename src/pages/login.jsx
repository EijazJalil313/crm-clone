import React, { useState } from 'react'
import { Input } from '../components/ui/input'
import { Checkbox } from '../components/ui/checkbox'
import { User, Lock, Eye, EyeOff, Share2, Camera, Share2Icon } from 'lucide-react'
import loginImg from '../assets/images/login.png'

export default function Login() {
    const [showPassword, setShowPassword] = useState(false)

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
                                <h2 className="text-white text-lg font-bold">AICRM</h2>
                                <p className="text-sm text-gray-300">Sign in to your account</p>
                            </div>
                        </div>
                    </div>

                    <form className="space-y-4">
                        <label className="block">
                            <span className="text-sm text-gray-200 mb-1 block">Username</span>
                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><User size={16} /></span>
                                <Input name="username" placeholder="" className="pl-10 pr-3 text-sm bg-white/10 border-transparent focus-visible:ring-2 focus-visible:ring-blue-300" />
                            </div>
                        </label>

                        <label className="block">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-gray-200 mb-1 block">Password</span>
                                <a href="#" className="text-sm text-blue-300 hover:underline">Forgot Password?</a>
                            </div>

                            <div className="relative">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><Lock size={16} /></span>
                                <Input
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="password"
                                    className="pl-10 pr-10 text-sm bg-white/10 border-transparent focus-visible:ring-2 focus-visible:ring-blue-300"
                                />
                                <button type="button" aria-label="toggle password" onClick={() => setShowPassword(s => !s)} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-300">
                                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </label>

                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 text-sm text-gray-200">
                                <Checkbox />
                                Remember Me
                            </label>
                        </div>

                        <div>
                            <button type="submit" className="w-full py-2.5 bg-gradient-to-r from-blue-400 to-indigo-500 text-white rounded-full font-semibold shadow-md hover:opacity-95">Sign In</button>
                        </div>

                        <div className="text-center text-sm text-gray-300">
                            New on our Platform? <a href="#" className="text-blue-300 hover:underline">Create an Account</a>
                        </div>

                        <div className="flex items-center gap-3 justify-center pt-2">
                            <div className="h-px bg-white/10 flex-1" />
                            <span className="text-xs text-gray-300">or</span>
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
