import { useState } from 'react'
import PasswordField from '../components/PasswordField.jsx'

export default function LoginPage({ onLogin, onSuccess }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)
    try {
      const user = await onLogin({ email, password })
      onSuccess(user)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="flex flex-1 items-center justify-center px-5 py-[54px]">
      <div className="w-full max-w-[440px] rounded-[18px] border border-[#e9e1d8] bg-[#fffefa] p-[38px] shadow-[0_20px_65px_rgba(65,39,29,0.07)] max-sm:p-[28px_22px]">
        <div className="mb-7">
          <p className="mb-[10px] text-xs font-bold uppercase tracking-[0.18em] text-[#843e39]">
            Welcome back
          </p>
          <h1 className="mb-[10px] font-serif text-[38px] leading-[1.1] tracking-[-0.045em] text-[#302521]">
            Log in
          </h1>
          <p className="text-sm leading-relaxed text-[#82756e]">
            Enter your account details to continue.
          </p>
        </div>
        <form className="grid gap-[17px]" onSubmit={handleSubmit}>
          <div className="grid gap-[7px]">
            <label className="text-[13px] font-bold text-[#302521]" htmlFor="login-email">
              Email address
            </label>
            <input
              autoComplete="email"
              className="min-h-[46px] w-full rounded-[9px] border border-[#e9e1d8] bg-white px-[13px] text-sm text-[#302521] placeholder:text-[#a69e96] transition focus:border-[#a24f48] focus:outline-none focus:ring-4 focus:ring-[#a24f48]/10"
              id="login-email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
              type="email"
              value={email}
            />
          </div>
          <PasswordField
            autoComplete="current-password"
            id="login-password"
            label="Password"
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Your password"
            value={password}
          />
          {error && (
            <p className="rounded-lg bg-[#fff0ef] p-3 text-[13px] leading-relaxed text-[#9c2d26]" role="alert">
              {error}
            </p>
          )}
          <button
            className="mt-1 flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#a24f48] px-[22px] text-sm font-bold text-white transition-colors hover:bg-[#843e39] disabled:cursor-wait disabled:opacity-70"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? 'Logging in…' : 'Log in'}
          </button>
        </form>
        <p className="mt-[23px] text-center text-[13px] text-[#82756e]">
          New here?{' '}
          <a className="font-bold text-[#843e39] hover:underline" href="#/register">
            Create an account
          </a>
        </p>
      </div>
    </section>
  )
}
