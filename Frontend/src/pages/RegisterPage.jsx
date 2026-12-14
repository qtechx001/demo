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
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-heading">
          <p className="eyebrow">Join Fashion Hub</p>
          <h1>Create account</h1>
          <p>Sign up to get started.</p>
        </div>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="register-username">Name</label>
            <input
              autoComplete="name"
              id="register-username"
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Your name"
              required
              type="text"
              value={username}
            />
          </div>
          <div className="form-field">
            <label htmlFor="register-mobile">
              Mobile number <span>(optional)</span>
            </label>
            <input
              autoComplete="tel"
              id="register-mobile"
              onChange={(event) => setMobileNumber(event.target.value)}
              placeholder="Your mobile number"
              type="tel"
              value={mobileNumber}
            />
          </div>
          <div className="form-field">
            <label htmlFor="register-email">Email address</label>
            <input
              autoComplete="email"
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
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="button button-primary" disabled={isSubmitting} type="submit">
            {isSubmitting ? 'Creating account…' : 'Create account'}
          </button>
        </form>
        <p className="auth-switch">
          Already have an account? <a href="#/login">Log in</a>
        </p>
      </div>
    </section>
  )
}
