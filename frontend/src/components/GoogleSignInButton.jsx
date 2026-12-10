import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/auth-context'
import { Alert } from './authUi'

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID

const GoogleSignInButton = ({ text = 'continue_with' }) => {
  const buttonRef = useRef(null)
  const navigate = useNavigate()
  const { setUser } = useAuth()
  const [error, setError] = useState('')

  useEffect(() => {
    if (!clientId) return

    const onCredential = async (credential) => {
      setError('')
      try {
        const res = await fetch('/api/auth/google', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ credential }),
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.message || 'Google sign-in failed')
        setUser(data.user)
        navigate('/')
      } catch (err) {
        setError(err.message)
      }
    }

    const render = () => {
      if (!window.google?.accounts?.id || !buttonRef.current) return
      window.google.accounts.id.initialize({
        client_id: clientId,
        callback: (response) => onCredential(response.credential),
      })
      window.google.accounts.id.renderButton(buttonRef.current, {
        type: 'standard',
        theme: 'outline',
        size: 'large',
        shape: 'pill',
        text,
        logo_alignment: 'left',
      })
    }

    if (window.google?.accounts?.id) {
      render()
      return
    }

    const existing = document.querySelector('script[data-gsi]')
    const script = existing || document.createElement('script')
    script.src = 'https://accounts.google.com/gsi/client'
    script.async = true
    script.defer = true
    script.setAttribute('data-gsi', 'true')
    script.addEventListener('load', render)

    if (!existing) document.body.appendChild(script)

    return () => script.removeEventListener('load', render)
  }, [navigate, setUser, text])

  if (!clientId) {
    return (
      <p className='rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-center text-xs text-amber-700'>
        Google sign-in isn&apos;t configured yet. Add VITE_GOOGLE_CLIENT_ID to
        frontend/.env and restart the dev server.
      </p>
    )
  }

  return (
    <div>
      {error && <Alert>{error}</Alert>}
      <div ref={buttonRef} className='flex w-full justify-center' />
    </div>
  )
}

export default GoogleSignInButton
