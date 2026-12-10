import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AuthCard, PasswordField, PrimaryButton, Alert, TextLink } from '../components/authUi'

const ResetPasswordPage = () => {
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const { token } = useParams()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }
    setIsLoading(true)
    try {
      const res = await fetch(`/api/auth/reset-password/${token}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Failed to reset password')
      setMessage(data.message || 'Password reset successfully')
      setTimeout(() => navigate('/login'), 1500)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AuthCard title='Set a new password' subtitle='Choose a new password for your account.'>
      {error && <Alert>{error}</Alert>}
      {message && <Alert variant='success'>{message}</Alert>}
      <form onSubmit={handleSubmit}>
        <PasswordField
          label='New password'
          id='password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder='New password'
          show={showPassword}
          onToggle={() => setShowPassword(!showPassword)}
          autoComplete='new-password'
        />
        <PasswordField
          label='Confirm new password'
          id='confirmPassword'
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder='Confirm new password'
          show={showPassword}
          onToggle={() => setShowPassword(!showPassword)}
          autoComplete='new-password'
        />
        <PrimaryButton loading={isLoading} loadingText='Resetting...'>
          Reset password
        </PrimaryButton>
      </form>
      <p className='mt-6 text-center text-sm text-slate-500'>
        <TextLink to='/login'>Back to log in</TextLink>
      </p>
    </AuthCard>
  )
}

export default ResetPasswordPage
