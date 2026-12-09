import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20'

export const AuthCard = ({ title, subtitle, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, ease: 'easeOut' }}
    className='w-full max-w-md'
  >
    <div className='mb-6 flex items-center justify-center gap-2'>
      <span className='flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-sm font-bold text-white'>
        F
      </span>
      <span className='text-lg font-semibold text-slate-900'>Free Auth</span>
    </div>

    <div className='rounded-xl border border-slate-200 bg-white p-8 shadow-sm'>
      <h1 className='text-xl font-semibold text-slate-900'>{title}</h1>
      {subtitle && <p className='mt-1 text-sm text-slate-500'>{subtitle}</p>}
      <div className='mt-6'>{children}</div>
    </div>
  </motion.div>
)

export const Field = ({ label, id, type = 'text', className = '', ...props }) => (
  <div className='mb-4'>
    <label htmlFor={id} className='mb-1.5 block text-sm font-medium text-slate-700'>
      {label}
    </label>
    <input id={id} type={type} className={`${inputClass} ${className}`} {...props} />
  </div>
)

export const PasswordField = ({
  label,
  id,
  value,
  onChange,
  placeholder,
  show,
  onToggle,
  autoComplete,
}) => (
  <div className='mb-4'>
    <label htmlFor={id} className='mb-1.5 block text-sm font-medium text-slate-700'>
      {label}
    </label>
    <div className='relative'>
      <input
        id={id}
        type={show ? 'text' : 'password'}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className={`${inputClass} pr-14`}
        required
      />
      <button
        type='button'
        onClick={onToggle}
        className='absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-500 hover:text-slate-700'
      >
        {show ? 'Hide' : 'Show'}
      </button>
    </div>
  </div>
)

export const PrimaryButton = ({ loading, loadingText = 'Please wait...', children }) => (
  <motion.button
    whileTap={{ scale: 0.99 }}
    type='submit'
    disabled={loading}
    className='mt-2 w-full rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60'
  >
    {loading ? loadingText : children}
  </motion.button>
)

export const Divider = ({ children = 'or' }) => (
  <div className='my-5 flex items-center gap-3'>
    <span className='h-px flex-1 bg-slate-200' />
    <span className='text-xs uppercase tracking-wide text-slate-400'>{children}</span>
    <span className='h-px flex-1 bg-slate-200' />
  </div>
)

export const Alert = ({ variant = 'error', children }) => {
  const styles =
    variant === 'error'
      ? 'border-red-200 bg-red-50 text-red-700'
      : 'border-emerald-200 bg-emerald-50 text-emerald-700'
  return <div className={`mb-4 rounded-lg border px-3 py-2 text-sm ${styles}`}>{children}</div>
}

export const TextLink = ({ to, children, state }) => (
  <Link to={to} state={state} className='font-medium text-emerald-600 hover:text-emerald-500 hover:underline'>
    {children}
  </Link>
)
