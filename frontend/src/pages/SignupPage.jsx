import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthCard, Field, PasswordField, PrimaryButton, Alert, TextLink } from '../components/authUi'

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

  if (isVerifying) {
    return (
      <AuthCard
        title='Check your email'
        subtitle={
          <>
            We sent a 6-digit code to <span className='font-medium text-slate-700'>{email}</span>.
          </>
        }
      >
        {error && <Alert>{error}</Alert>}
        <form onSubmit={handleVerify}>
          <Field
            label='Verification code'
            id='code'
            inputMode='numeric'
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder='123456'
            className='text-center tracking-[0.4em]'
            required
          />
          <PrimaryButton loading={isLoading} loadingText='Verifying...'>
            Verify email
          </PrimaryButton>
        </form>
      </AuthCard>
    )
  }

  return (
    <AuthCard title='Create your account' subtitle='Start capturing your notes in seconds.'>
      {error && <Alert>{error}</Alert>}
      <form onSubmit={handleSignup}>
        <Field
          label='Full name'
          id='name'
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder='Jane Doe'
          autoComplete='name'
          required
        />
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
          placeholder='Create a password'
          show={showPassword}
          onToggle={() => setShowPassword(!showPassword)}
          autoComplete='new-password'
        />
        <PrimaryButton loading={isLoading} loadingText='Creating account...'>
          Create account
        </PrimaryButton>
      </form>
      <p className='mt-6 text-center text-sm text-slate-500'>
        Already have an account? <TextLink to='/login'>Log in</TextLink>
      </p>
    </AuthCard>
  )
}

export default SignupPage
