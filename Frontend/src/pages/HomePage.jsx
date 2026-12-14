export default function HomePage({ user }) {
  return (
    <section className="home-page">
      <div className="home-content">
        <p className="eyebrow">Fashion Hub &amp; Dress Studio</p>
        <h1>{user ? `Welcome, ${user.username}` : 'Welcome to Fashion Hub'}</h1>
        <p>
          {user
            ? 'Your account is ready. We’re glad you’re here.'
            : 'A little place to find your style. Create an account or log in to get started.'}
        </p>
        {!user && (
          <div className="home-actions">
            <a className="button button-primary" href="#/register">
              Create an account
            </a>
            <a className="button button-secondary" href="#/login">
              Log in
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
