import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthCard, Field, PasswordField, PrimaryButton, Divider, Alert, TextLink } from '../components/authUi'
import GoogleSignInButton from '../components/GoogleSignInButton'
import { useAuth } from '../context/auth-context'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const navigate = useNavigate()
  const { setUser } = useAuth()

  const needsVerify = error.toLowerCase().includes('verify')

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Login failed')
      setUser(data.user)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthCard title='Welcome back' subtitle='Log in to your Free Auth account.'>
      {error && <Alert>{error}</Alert>}
      {needsVerify && (
        <p className='mb-4 text-sm text-slate-500'>
          Need a new code?{' '}
          <TextLink to='/verify-email' state={{ email }}>
            Verify your email
          </TextLink>
        </p>
      )}
      <form onSubmit={handleLogin}>
        <Field
          label='Email'
          id='email'
          type='email'
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder='you@example.com'
          autoComplete='email'
          required
        />
        <PasswordField
          label='Password'
          id='password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder='Your password'
          show={showPassword}
          onToggle={() => setShowPassword(!showPassword)}
          autoComplete='current-password'
        />
        <PrimaryButton loading={isLoading} loadingText='Logging in...'>
          Log in
        </PrimaryButton>
      </form>

      <div className='mt-6 flex justify-center text-sm text-slate-500'>
        <TextLink to='/forgot-password'>Forgot password?</TextLink>
      </div>

      <Divider />
      <GoogleSignInButton />

      <p className='mt-3 text-center text-sm text-slate-500'>
        New to Free Auth? <TextLink to='/signup'>Sign up</TextLink>
      </p>
    </AuthCard>
  )
}

export default LoginPage
