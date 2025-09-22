import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { authAPI } from '../services/api.js'

const AuthContext = createContext(null)
const TOKEN_KEY = 'auth_token'
const USER_KEY = 'user_data'

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		// Check if user is already logged in
		const token = localStorage.getItem(TOKEN_KEY)
		const userData = localStorage.getItem(USER_KEY)
		
		if (token && userData) {
			try {
				setUser(JSON.parse(userData))
			} catch (error) {
				console.error('Error parsing user data:', error)
				localStorage.removeItem(TOKEN_KEY)
				localStorage.removeItem(USER_KEY)
			}
		}
		setLoading(false)
	}, [])

	const login = async (email, password) => {
		try {
			const response = await authAPI.login({ email, password })
			const token = response.token
			
			// Store token and user data
			localStorage.setItem(TOKEN_KEY, token)
			localStorage.setItem(USER_KEY, JSON.stringify({ email }))
			
			const userData = { email }
			setUser(userData)
			return { success: true }
		} catch (error) {
			console.error('Login failed:', error)
			return { success: false, error: error.message }
		}
	}

	const signup = async (userData) => {
		try {
			const response = await authAPI.signup(userData)
			const token = response.token
			
			// Store token and user data
			localStorage.setItem(TOKEN_KEY, token)
			localStorage.setItem(USER_KEY, JSON.stringify({ email: userData.email }))
			
			const user = { email: userData.email }
			setUser(user)
			return { success: true }
		} catch (error) {
			console.error('Signup failed:', error)
			return { success: false, error: error.message }
		}
	}

	const logout = () => {
		localStorage.removeItem(TOKEN_KEY)
		localStorage.removeItem(USER_KEY)
		setUser(null)
	}

	const value = useMemo(() => ({ 
		user, 
		isAuthenticated: !!user, 
		loading,
		login, 
		signup,
		logout 
	}), [user, loading])
	
	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() { const ctx = useContext(AuthContext); if (!ctx) throw new Error('useAuth inside provider'); return ctx }











