import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Header from '../components/Header.jsx'

export default function Signup() {
	const [formData, setFormData] = useState({
		email: '',
		password: '',
		name: '',
		address: '',
		city: ''
	})
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)
	const navigate = useNavigate()
	const { signup } = useAuth()

	const handleChange = (e) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value
		})
	}

	const submit = async (e) => {
		e.preventDefault()
		setError('')
		setLoading(true)

		// Basic validation
		if (!formData.email || !formData.password || !formData.name) {
			setError('Please fill in all required fields.')
			setLoading(false)
			return
		}

		if (formData.password.length < 6) {
			setError('Password must be at least 6 characters long.')
			setLoading(false)
			return
		}

		try {
			const result = await signup(formData)
			if (result.success) {
				navigate('/')
			} else {
				setError(result.error || 'Signup failed. Please try again.')
			}
		} catch (error) {
			setError('An unexpected error occurred. Please try again.')
		} finally {
			setLoading(false)
		}
	}

	return (
		<div>
			<Header />
			<div className="auth-container">
				<div className="auth-card">
					<h2 style={{ marginTop: 0 }}>Create account</h2>
					<form onSubmit={submit}>
						<input 
							className="input" 
							type="email" 
							name="email"
							placeholder="Email" 
							value={formData.email} 
							onChange={handleChange}
							required
						/>
						<input 
							className="input" 
							type="password" 
							name="password"
							placeholder="Password (min 6 characters)" 
							value={formData.password} 
							onChange={handleChange}
							required
							style={{ marginTop: 10 }}
						/>
						<input 
							className="input" 
							type="text" 
							name="name"
							placeholder="Full Name" 
							value={formData.name} 
							onChange={handleChange}
							required
							style={{ marginTop: 10 }}
						/>
						<input 
							className="input" 
							type="text" 
							name="address"
							placeholder="Address (optional)" 
							value={formData.address} 
							onChange={handleChange}
							style={{ marginTop: 10 }}
						/>
						<input 
							className="input" 
							type="text" 
							name="city"
							placeholder="City (optional)" 
							value={formData.city} 
							onChange={handleChange}
							style={{ marginTop: 10 }}
						/>
						{error && <div style={{ color: '#b91c1c', marginTop: 8, fontSize: 14 }}>{error}</div>}
						<button 
							className="button" 
							type="submit" 
							style={{ marginTop: 10 }}
							disabled={loading}
						>
							{loading ? 'Creating Account...' : 'Create Account'}
						</button>
					</form>
					<p style={{ fontSize: 12, color: '#6b7280', marginTop: 10 }}>
						By creating an account, you agree to our Terms of Service.
					</p>
				</div>
			</div>
		</div>
	)
}











