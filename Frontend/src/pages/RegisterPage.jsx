import { useState } from 'react'
import PasswordField from '../components/PasswordField.jsx'

export default function RegisterPage({ onRegister, onSuccess }) {
  const [username, setUsername] = useState('')
  const [mobileNumber, setMobileNumber] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setIsSubmitting(true)
    try {
      const user = await onRegister({
        username,
        mobile_number: mobileNumber,
        email,
        password,
      })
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
            Join Fashion Hub
          </p>
          <h1 className="mb-[10px] font-serif text-[38px] leading-[1.1] tracking-[-0.045em] text-[#302521]">
            Create account
          </h1>
          <p className="text-sm leading-relaxed text-[#82756e]">Sign up to get started.</p>
        </div>
        <form className="grid gap-[17px]" onSubmit={handleSubmit}>
          <div className="grid gap-[7px]">
            <label className="text-[13px] font-bold text-[#302521]" htmlFor="register-username">
              Name
            </label>
            <input
              autoComplete="name"
              className="min-h-[46px] w-full rounded-[9px] border border-[#e9e1d8] bg-white px-[13px] text-sm text-[#302521] placeholder:text-[#a69e96] transition focus:border-[#a24f48] focus:outline-none focus:ring-4 focus:ring-[#a24f48]/10"
              id="register-username"
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Your name"
              required
              type="text"
              value={username}
            />
          </div>
          <div className="grid gap-[7px]">
            <label className="text-[13px] font-bold text-[#302521]" htmlFor="register-mobile">
              Mobile number <span>(optional)</span>
            </label>
            <input
              autoComplete="tel"
              className="min-h-[46px] w-full rounded-[9px] border border-[#e9e1d8] bg-white px-[13px] text-sm text-[#302521] placeholder:text-[#a69e96] transition focus:border-[#a24f48] focus:outline-none focus:ring-4 focus:ring-[#a24f48]/10"
              id="register-mobile"
              onChange={(event) => setMobileNumber(event.target.value)}
              placeholder="Your mobile number"
              type="tel"
              value={mobileNumber}
            />
          </div>
          <div className="grid gap-[7px]">
            <label className="text-[13px] font-bold text-[#302521]" htmlFor="register-email">
              Email address
            </label>
            <input
              autoComplete="email"
              className="min-h-[46px] w-full rounded-[9px] border border-[#e9e1d8] bg-white px-[13px] text-sm text-[#302521] placeholder:text-[#a69e96] transition focus:border-[#a24f48] focus:outline-none focus:ring-4 focus:ring-[#a24f48]/10"
              id="register-email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
              type="email"
              value={email}
            />
          </div>
          <PasswordField
            autoComplete="new-password"
            id="register-password"
            label="Password"
            minLength={8}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="At least 8 characters"
            value={password}
          />
          <PasswordField
            autoComplete="new-password"
            id="register-confirm-password"
            label="Confirm password"
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder="Re-enter your password"
            value={confirmPassword}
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
            {isSubmitting ? 'Creating account…' : 'Create account'}
          </button>
        </form>
        <p className="mt-[23px] text-center text-[13px] text-[#82756e]">
          Already have an account?{' '}
          <a className="font-bold text-[#843e39] hover:underline" href="#/login">
            Log in
          </a>
        </p>
      </div>
    </section>
  )
}
