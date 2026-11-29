// S1-11: Auth context, keeps the logged-in user and login/logout actions
import React, { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../api/client'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  async function refreshMe() {
    try {
      const me = await api.get('/api/auth/me/')
      setUser(me)
    } catch (e) {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refreshMe()
  }, [])

  async function login(email, password) {
    const loggedIn = await api.post('/api/auth/login/', { email, password })
    setUser(loggedIn)
    return loggedIn
  }

  async function logout() {
    try {
      await api.post('/api/auth/logout/')
    } finally {
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refreshMe }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
