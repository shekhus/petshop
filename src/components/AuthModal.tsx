import React, { useState } from 'react'
import { Logo } from '../assets/images/images'

interface Props {
    isOpen: boolean;
    onClose: () => void;
    defaultTab?: 'signin' | 'signup';
}

const AuthModal = ({ isOpen, onClose, defaultTab = 'signin' }: Props) => {
    const [activeTab, setActiveTab] = useState<'signin' | 'signup'>(defaultTab)

    const [signInForm, setSignInForm] = useState({ email: '', password: '' })
    const [signUpForm, setSignUpForm] = useState({ name: '', email: '', password: '', confirmPassword: '' })

    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [successMessage, setSuccessMessage] = useState('')

    if (!isOpen) return null

    const handleTabSwitch = (tab: 'signin' | 'signup') => {
        setActiveTab(tab)
        setError('')
        setSuccessMessage('')
    }

    const handleSignIn = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            const res = await fetch('/api/v1/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: signInForm.email, password: signInForm.password }),
            })
            const data = await res.json()
            if (!res.ok) throw new Error(data.message || 'Sign in failed')
            setSuccessMessage(`Welcome back, ${data.user?.name || 'User'}!`)
            setTimeout(() => onClose(), 1500)
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        if (signUpForm.password !== signUpForm.confirmPassword) {
            setError('Passwords do not match')
            return
        }
        setLoading(true)
        try {
            const res = await fetch('/api/v1/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: signUpForm.name,
                    email: signUpForm.email,
                    password: signUpForm.password,
                    gender: 'unspecified',
                }),
            })
            const data = await res.json()
            if (!res.ok) throw new Error(data.message || 'Registration failed')
            setSuccessMessage('Account created! You are now signed in.')
            setTimeout(() => onClose(), 1500)
        } catch (err: any) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center' onClick={onClose}>
            {/* Backdrop */}
            <div className='absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm' />

            {/* Modal */}
            <div
                className='relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden'
                onClick={e => e.stopPropagation()}
            >
                {/* Blue top accent bar */}
                <div className='h-1.5 w-full bg-gradient-to-r from-blue-500 to-blue-600' />

                {/* Close button */}
                <button
                    onClick={onClose}
                    className='absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl leading-none font-light'
                >
                    ×
                </button>

                <div className='px-8 pt-8 pb-10'>
                    {/* Logo + Brand */}
                    <div className='flex flex-col items-center mb-2'>
                        <div className='flex items-center gap-2 mb-1'>
                            <img src={Logo} alt='PetWorld' className='w-8 h-8 object-contain' />
                            <span className='text-xl font-bold text-gray-800 tracking-wide'>PETWORLD</span>
                        </div>
                        <p className='text-sm text-gray-500 mt-1'>
                            {activeTab === 'signin' ? 'Sign in to your account' : 'Create your free account'}
                        </p>
                    </div>

                    {/* Tabs */}
                    <div className='flex rounded-full bg-gray-100 p-1 my-6'>
                        <button
                            onClick={() => handleTabSwitch('signin')}
                            className={`flex-1 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                                activeTab === 'signin'
                                    ? 'bg-white text-blue-600 shadow border border-blue-100'
                                    : 'text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            Sign In
                        </button>
                        <button
                            onClick={() => handleTabSwitch('signup')}
                            className={`flex-1 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                                activeTab === 'signup'
                                    ? 'bg-white text-blue-600 shadow border border-blue-100'
                                    : 'text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            Sign Up
                        </button>
                    </div>

                    {/* Error / Success */}
                    {error && (
                        <div className='mb-4 px-4 py-2 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg'>
                            {error}
                        </div>
                    )}
                    {successMessage && (
                        <div className='mb-4 px-4 py-2 bg-green-50 border border-green-200 text-green-600 text-sm rounded-lg'>
                            {successMessage}
                        </div>
                    )}

                    {/* Sign In Form */}
                    {activeTab === 'signin' && (
                        <form onSubmit={handleSignIn} className='space-y-4'>
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>Email Address</label>
                                <input
                                    type='email'
                                    placeholder='you@example.com'
                                    value={signInForm.email}
                                    onChange={e => setSignInForm({ ...signInForm, email: e.target.value })}
                                    required
                                    className='w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent'
                                />
                            </div>
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>Password</label>
                                <input
                                    type='password'
                                    placeholder='••••••••'
                                    value={signInForm.password}
                                    onChange={e => setSignInForm({ ...signInForm, password: e.target.value })}
                                    required
                                    className='w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent'
                                />
                            </div>
                            <div className='text-right'>
                                <span className='text-sm text-blue-500 cursor-pointer hover:underline'>
                                    Forgot your password?
                                </span>
                            </div>
                            <button
                                type='submit'
                                disabled={loading}
                                className='w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors duration-200'
                            >
                                {loading ? 'Signing in...' : 'Sign In'}
                            </button>
                        </form>
                    )}

                    {/* Sign Up Form */}
                    {activeTab === 'signup' && (
                        <form onSubmit={handleSignUp} className='space-y-4'>
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>Full Name</label>
                                <input
                                    type='text'
                                    placeholder='Jane Doe'
                                    value={signUpForm.name}
                                    onChange={e => setSignUpForm({ ...signUpForm, name: e.target.value })}
                                    required
                                    className='w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent'
                                />
                            </div>
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>Email Address</label>
                                <input
                                    type='email'
                                    placeholder='you@example.com'
                                    value={signUpForm.email}
                                    onChange={e => setSignUpForm({ ...signUpForm, email: e.target.value })}
                                    required
                                    className='w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent'
                                />
                            </div>
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>Password</label>
                                <input
                                    type='password'
                                    placeholder='••••••••'
                                    value={signUpForm.password}
                                    onChange={e => setSignUpForm({ ...signUpForm, password: e.target.value })}
                                    required
                                    className='w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent'
                                />
                            </div>
                            <div>
                                <label className='block text-sm font-medium text-gray-700 mb-1'>Confirm Password</label>
                                <input
                                    type='password'
                                    placeholder='••••••••'
                                    value={signUpForm.confirmPassword}
                                    onChange={e => setSignUpForm({ ...signUpForm, confirmPassword: e.target.value })}
                                    required
                                    className='w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-transparent'
                                />
                            </div>
                            <button
                                type='submit'
                                disabled={loading}
                                className='w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors duration-200'
                            >
                                {loading ? 'Creating account...' : 'Create Account'}
                            </button>
                        </form>
                    )}

                    {/* Divider */}
                    <div className='flex items-center my-5'>
                        <div className='flex-1 h-px bg-gray-200' />
                        <span className='mx-3 text-sm text-gray-400'>or</span>
                        <div className='flex-1 h-px bg-gray-200' />
                    </div>

                    {/* Google Button */}
                    <button className='w-full flex items-center justify-center gap-3 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors duration-200'>
                        <svg width='20' height='20' viewBox='0 0 48 48'>
                            <path fill='#EA4335' d='M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z'/>
                            <path fill='#4285F4' d='M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z'/>
                            <path fill='#FBBC05' d='M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z'/>
                            <path fill='#34A853' d='M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z'/>
                        </svg>
                        <span className='text-sm font-medium text-gray-700'>Continue with Google</span>
                    </button>

                    {/* Footer link */}
                    <p className='text-center text-sm text-gray-500 mt-5'>
                        {activeTab === 'signin' ? (
                            <>Don't have an account?{' '}
                                <span
                                    onClick={() => handleTabSwitch('signup')}
                                    className='text-blue-600 font-semibold cursor-pointer hover:underline'
                                >
                                    Sign up free
                                </span>
                            </>
                        ) : (
                            <>Already have an account?{' '}
                                <span
                                    onClick={() => handleTabSwitch('signin')}
                                    className='text-blue-600 font-semibold cursor-pointer hover:underline'
                                >
                                    Sign in
                                </span>
                            </>
                        )}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default AuthModal
