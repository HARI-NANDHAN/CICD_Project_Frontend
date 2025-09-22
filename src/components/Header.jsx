import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function Header() {
	const { user, logout } = useAuth()
	const { count } = useCart()
	const navigate = useNavigate()


	return (
		<header className="header">
			<Link to="/" className="header-link" style={{ fontSize: 24, fontWeight: 800, textDecoration: 'none' }}>
				Online <span style={{ color: '#ff9900' }}>shop</span>
			</Link>
			<div className="search">
				<input placeholder="Search products" />
				<button>🔍</button>
			</div>
			<div className="header-links">
				{user ? (
					<div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
						<span style={{ fontSize: '12px', color: '#ccc' }}>Hello, {user.email.split('@')[0]}</span>
						<button className="header-link" onClick={logout} style={{ fontSize: '14px', fontWeight: '600' }}>
							Account & Lists
						</button>
					</div>
				) : (
					<Link to="/login" className="header-link" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
						<span style={{ fontSize: '12px', color: '#ccc' }}>Hello, sign in</span>
						<span style={{ fontSize: '14px', fontWeight: '600' }}>Account & Lists</span>
					</Link>
				)}
				<button className="header-link" onClick={() => navigate('/orders')} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
					<span style={{ fontSize: '12px', color: '#ccc' }}>Returns</span>
					<span style={{ fontSize: '14px', fontWeight: '600' }}>& Orders</span>
				</button>
				<button className="cart-btn" onClick={() => navigate('/cart')}>
					🛒 Cart ({count})
				</button>
			</div>
		</header>
	)
}
