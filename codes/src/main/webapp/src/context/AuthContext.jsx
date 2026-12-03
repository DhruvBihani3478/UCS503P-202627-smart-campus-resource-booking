
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react"

import api from "../services/api"

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get("/auth/me")
      .then((response) => {
        setUser(response.data.user)
      })
      .catch(() => {
        setUser(null)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  async function login(email, password) {
    const response = await api.post("/auth/login", {
      email,
      password
    })

    setUser(response.data.user)
  }

  async function register(name, email, password) {
    return api.post("/auth/register", {
      name,
      email,
      password
    })
  }

  async function logout() {
    try {
      await api.post("/auth/logout")
    } finally {
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
