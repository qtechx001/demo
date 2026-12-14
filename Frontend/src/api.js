const apiBaseUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api')
  .replace(/\/+$/, '')

async function postAuth(path, data) {
  let response
  try {
    response = await fetch(`${apiBaseUrl}/auth/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
  } catch {
    throw new Error('Unable to reach the server. Please try again.')
  }

  let result
  try {
    result = await response.json()
  } catch {
    throw new Error('The server returned an invalid response.')
  }

  if (!response.ok) {
    throw new Error(result.message || 'The request could not be completed.')
  }
  if (!result.user) {
    throw new Error('The server response was missing account details.')
  }
  return result.user
}

export function loginUser(credentials) {
  return postAuth('login', credentials)
}

export function registerUser(details) {
  return postAuth('register', details)
}