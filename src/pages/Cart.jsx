import React from 'react'
import Header from '../components/Header.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'

export default function Cart() {
	const { items, setQuantity, remove, subtotal } = useCart()
	const { isAuthenticated } = useAuth()
	const navigate = useNavigate()

	const proceed = () => {
		if (!isAuthenticated) { navigate('/login'); return }
		navigate('/checkout')
	}

	return (
		<div>
			<Header />
			<div className="cart-page">
				<div className="cart-list">
					<h3>Shopping Cart</h3>
					{items.length === 0 && <div>Your Online shop Cart is empty.</div>}
					{items.map((it) => (
						<div key={it.id} className="cart-item">
							<img className="cart-thumb" src={it.image} alt={it.title} />
							<div>
								<div style={{ fontWeight: 700 }}>{it.title}</div>
								<div style={{ color: '#b12704', fontWeight: 700 }}>${it.price}</div>
								<div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
									<input type="number" min="1" value={it.quantity} onChange={(e) => setQuantity(it.id, Math.max(1, Number(e.target.value)))} />
									<button onClick={() => remove(it.id)}>Delete</button>
								</div>
							</div>
							<div style={{ fontWeight: 700 }}>${(it.price * it.quantity).toFixed(2)}</div>
						</div>
					))}
				</div>
				<aside className="cart-sidebar">
					<div style={{ marginBottom: 10 }}>Subtotal ({items.reduce((s, x) => s + x.quantity, 0)} items): <span style={{ fontWeight: 700 }}>${subtotal.toFixed(2)}</span></div>
					<button className="button" onClick={proceed} disabled={items.length === 0}>Proceed to checkout</button>
				</aside>
			</div>
		</div>
	)
}
