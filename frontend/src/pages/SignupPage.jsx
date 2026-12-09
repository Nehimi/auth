import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'

const SignupPage = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isVerifying, setIsVerifying] = useState(false)

  const navigate = useNavigate()

  const handleSignup = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Something went wrong')
      setIsVerifying(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerify = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/verify-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Invalid verification code')
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className='w-full max-w-md mx-4 bg-gray-800 bg-opacity-50 backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden'
    >
      <div className='p-8'>
        <h2 className='text-3xl font-bold mb-6 text-center bg-gradient-to-r from-green-400 to-emerald-500 text-transparent bg-clip-text'>
          {isVerifying ? 'Verify Your Email' : 'Create Account'}
        </h2>

        {error && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className='bg-red-500 bg-opacity-20 text-red-400 text-sm rounded-lg px-4 py-2 mb-4'
          >
            {error}
          </motion.p>
        )}

        {isVerifying ? (
          <form onSubmit={handleVerify}>
            <p className='text-gray-300 text-sm text-center mb-4'>
              We sent a 6-digit code to <span className='text-green-400'>{email}</span>. Enter it below.
            </p>
            <input
              type='text'
              inputMode='numeric'
              maxLength={6}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder='Enter verification code'
              className='w-full px-4 py-2 mb-4 bg-gray-700 bg-opacity-50 rounded-lg border border-gray-600 text-white placeholder-gray-400 text-center text-lg tracking-widest focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500'
              required
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type='submit'
              disabled={isLoading}
              className='w-full py-2 px-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200'
            >
              {isLoading ? 'Verifying...' : 'Verify Email'}
            </motion.button>
          </form>
        ) : (
          <form onSubmit={handleSignup}>
            <input
              type='text'
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder='Full name'
              className='w-full px-4 py-2 mb-4 bg-gray-700 bg-opacity-50 rounded-lg border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500'
              required
            />
            <input
              type='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder='Email address'
              className='w-full px-4 py-2 mb-4 bg-gray-700 bg-opacity-50 rounded-lg border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500'
              required
            />
            <div className='relative mb-6'>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder='Password'
                className='w-full px-4 py-2 bg-gray-700 bg-opacity-50 rounded-lg border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500'
                required
              />
              <button
                type='button'
                onClick={() => setShowPassword(!showPassword)}
                className='absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 hover:text-gray-200'
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type='submit'
              disabled={isLoading}
              className='w-full py-2 px-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200'
            >
              {isLoading ? 'Signing up...' : 'Sign Up'}
            </motion.button>
          </form>
        )}

        {!isVerifying && (
          <div className='mt-4 text-center'>
            <Link to='/login' className='text-sm text-green-400 hover:underline'>
              Already have an account? Login
            </Link>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default SignupPage
