import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AuthCard, Field, PrimaryButton, Alert, TextLink } from '../components/authUi'

const VerifyEmailPage = () => {
  const { state } = useLocation()
  const navigate = useNavigate()

  const [email, setEmail] = useState(state?.email || '')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isResending, setIsResending] = useState(false)

  const handleVerify = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/verify-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Invalid verification code')
      setMessage('Email verified. Taking you to log in...')
      setTimeout(() => navigate('/login'), 1500)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const handleResend = async () => {
    if (!email) {
      setError('Enter your email first so we know where to send the code.')
      return
    }
    setError('')
    setMessage('')
    setIsResending(true)
    try {
      const res = await fetch('/api/auth/resend-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Could not send a new code')
      setMessage(data.message || 'A new code is on its way.')
    } catch (err) {
      setError(err.message)
    } finally {
      setIsResending(false)
    }
  }

  return (
    <AuthCard
      title='Verify your email'
      subtitle='Enter the 6-digit code we emailed you to finish setting up your account.'
    >
      {error && <Alert>{error}</Alert>}
      {message && <Alert variant='success'>{message}</Alert>}
      <form onSubmit={handleVerify}>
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
      <div className='mt-6 flex flex-col items-center gap-2 text-sm text-slate-500'>
        <button
          type='button'
          onClick={handleResend}
          disabled={isResending}
          className='font-medium text-emerald-600 hover:text-emerald-500 hover:underline disabled:opacity-60'
        >
          {isResending ? 'Sending...' : "Didn't get a code? Send a new one"}
        </button>
        <p>
          Already verified? <TextLink to='/login'>Log in</TextLink>
        </p>
      </div>
    </AuthCard>
  )
}

export default VerifyEmailPage
