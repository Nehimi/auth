import { useState } from 'react'
import { AuthCard, Field, PrimaryButton, Alert, TextLink } from '../components/authUi'

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    setIsLoading(true)
    try {
      const res = await fetch('/api/auth/forget-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Something went wrong')
      setMessage(data.message || 'Password reset email sent successfully')
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthCard
      title='Forgot password'
      subtitle='Enter your email and we will send you a link to reset your password.'
    >
      {error && <Alert>{error}</Alert>}
      {message && <Alert variant='success'>{message}</Alert>}
      <form onSubmit={handleSubmit}>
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
        <PrimaryButton loading={isLoading} loadingText='Sending...'>
          Send reset link
        </PrimaryButton>
      </form>
      <p className='mt-6 text-center text-sm text-slate-500'>
        <TextLink to='/login'>Back to log in</TextLink>
      </p>
    </AuthCard>
  )
}

export default ForgotPasswordPage
