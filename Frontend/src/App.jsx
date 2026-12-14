import { useEffect, useState } from 'react'
import { loginUser, registerUser } from './api.js'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import './App.css'

function currentPage() {
  const page = window.location.hash.replace(/^#\/?/, '')
  return page === 'login' || page === 'register' ? page : 'home'
}

function App() {
  const [page, setPage] = useState(currentPage)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const updatePage = () => setPage(currentPage())
    window.addEventListener('hashchange', updatePage)
    return () => window.removeEventListener('hashchange', updatePage)
  }, [])

  function handleAuthSuccess(authenticatedUser) {
    setUser(authenticatedUser)
    window.location.hash = '/'
  }

  function handleLogout() {
    setUser(null)
    window.location.hash = '/'
  }

  return (
    <main className="app-shell">
      <header className="site-header">
        <a className="brand" href="#/" aria-label="Fashion Hub home">
          <span className="brand-mark">F</span>
          <span>Fashion Hub</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#/" aria-current={page === 'home' ? 'page' : undefined}>
            Home
          </a>
          {user ? (
            <button className="nav-button" onClick={handleLogout} type="button">
              Log out
            </button>
          ) : (
            <>
              <a href="#/login" aria-current={page === 'login' ? 'page' : undefined}>
                Log in
              </a>
              <a
                className="nav-signup"
                href="#/register"
                aria-current={page === 'register' ? 'page' : undefined}
              >
                Create account
              </a>
            </>
          )}
        </nav>
      </header>

      {page === 'login' ? (
        <LoginPage onLogin={loginUser} onSuccess={handleAuthSuccess} />
      ) : page === 'register' ? (
        <RegisterPage onRegister={registerUser} onSuccess={handleAuthSuccess} />
      ) : (
        <HomePage user={user} />
      )}

      <footer className="site-footer">Fashion Hub &amp; Dress Studio</footer>
    </main>
  )
}

export default App
