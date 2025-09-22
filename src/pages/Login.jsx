import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import Header from '../components/Header.jsx'

export default function Login() {
	const [formData, setFormData] = useState({
		email: '',
		password: ''
	})
	const [error, setError] = useState('')
	const [loading, setLoading] = useState(false)
	const navigate = useNavigate()
	const { login } = useAuth()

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
		if (!formData.email || !formData.password) {
			setError('Please fill in all fields.')
			setLoading(false)
			return
		}

		try {
			const result = await login(formData.email, formData.password)
			if (result.success) {
				navigate('/')
			} else {
				setError(result.error || 'Login failed. Please check your credentials.')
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
					<h2 style={{ marginTop: 0 }}>Sign in</h2>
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
							placeholder="Password" 
							value={formData.password} 
							onChange={handleChange}
							required
							style={{ marginTop: 10 }}
						/>
						{error && <div style={{ color: '#b91c1c', marginTop: 8, fontSize: 14 }}>{error}</div>}
						<button 
							className="button" 
							type="submit" 
							style={{ marginTop: 10 }}
							disabled={loading}
						>
							{loading ? 'Signing In...' : 'Sign In'}
						</button>
					</form>
					<p style={{ fontSize: 12, color: '#6b7280', marginTop: 10 }}>
						By continuing, you agree to our Terms of Service.
					</p>
					<p style={{ fontSize: 14, marginTop: 10 }}>
						New to our store? <Link to="/signup">Create your account</Link>
					</p>
				</div>
			</div>
		</div>
	)
}











