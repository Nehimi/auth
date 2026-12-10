import { useAuth } from '../context/auth-context'

const Home = () => {
  const { user, logout } = useAuth()

  return (
    <div className='w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm'>
      <h1 className='text-xl font-semibold text-slate-900'>Welcome back, {user?.name}</h1>
      <p className='mt-1 text-sm text-slate-500'>You are signed in as {user?.email}.</p>
      <button
        type='button'
        onClick={logout}
        className='mt-6 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50'
      >
        Log out
      </button>
    </div>
  )
}

export default Home
