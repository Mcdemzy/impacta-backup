const STORAGE_KEY = 'impacta-admin-auth'

export function isAuthenticated(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export interface SignInResult {
  ok: boolean
  error?: string
}

// TODO: replace with real API call when backend exists
export async function signIn(email: string, password: string): Promise<SignInResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const validEmail = /^\S+@\S+\.\S+$/.test(email.trim())
      const validPassword = password.length >= 4

      if (validEmail && validPassword) {
        try {
          sessionStorage.setItem(STORAGE_KEY, '1')
        } catch {
          // sessionStorage unavailable — silently continue
        }
        resolve({ ok: true })
      } else {
        resolve({
          ok: false,
          error: "This doesn't look quite right",
        })
      }
    }, 500)
  })
}

export function signOut(): void {
  try {
    sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // no-op
  }
}