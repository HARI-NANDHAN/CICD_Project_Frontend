import React, { useState } from 'react'
import Header from '../components/Header.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom'
import { useOrders } from '../context/OrdersContext.jsx'

export default function Checkout() {
	const { items, subtotal, clear } = useCart()
	const { isAuthenticated } = useAuth()
	const { createOrder } = useOrders()
	const navigate = useNavigate()

	const [name, setName] = useState('')
	const [address, setAddress] = useState('')
	const [city, setCity] = useState('')
	const [payment, setPayment] = useState('cash')
	const [cardNumber, setCardNumber] = useState('')
	const [expiry, setExpiry] = useState('')
	const [cvv, setCvv] = useState('')
	const [error, setError] = useState('')

	if (!isAuthenticated) {
		navigate('/login')
	}

	const validateCard = () => {
		if (payment !== 'online') return true
		const digits = cardNumber.replace(/\s+/g, '')
		if (!/^\d{16}$/.test(digits)) return false
		if (!/^\d{2}\/\d{2}$/.test(expiry)) return false
		if (!/^\d{3}$/.test(cvv)) return false
		return true
	}

	const place = async (e) => {
		e.preventDefault()
		setError('')
		if (!name || !address || !city) { setError('Please fill all details.'); return }
		if (!validateCard()) { setError('Please enter valid card details.'); return }
		
		try {
			const order = await createOrder(
				{ customer: { name, address, city }, payment: { method: payment, ...(payment === 'online' ? { cardLast4: cardNumber.slice(-4) } : {}) } },
				items,
				subtotal
			)
			clear()
			navigate(`/order/${order.id}`)
		} catch (error) {
			setError('Failed to place order. Please try again.')
			console.error('Order placement failed:', error)
		}
	}

	return (
		<div>
			<Header />
			<div className="cart-page" style={{ gridTemplateColumns: '1fr 380px' }}>
				<form className="cart-list" onSubmit={place}>
					<h3>Checkout</h3>
					<label>Name<input className="input" value={name} onChange={(e) => setName(e.target.value)} /></label>
					<label style={{ marginTop: 10 }}>Address<input className="input" value={address} onChange={(e) => setAddress(e.target.value)} /></label>
					<label style={{ marginTop: 10 }}>City<input className="input" value={city} onChange={(e) => setCity(e.target.value)} /></label>
					<div style={{ marginTop: 10 }}>Payment method</div>
					<div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
						<label><input type="radio" checked={payment === 'online'} onChange={() => setPayment('online')} /> Online pay</label>
						<label><input type="radio" checked={payment === 'cash'} onChange={() => setPayment('cash')} /> Cash on delivery</label>
					</div>
					{payment === 'online' && (
						<div style={{ display: 'grid', gap: 8, marginTop: 10 }}>
							<input className="input" placeholder="Card number (16 digits)" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} />
							<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
								<input className="input" placeholder="MM/YY" value={expiry} onChange={(e) => setExpiry(e.target.value)} />
								<input className="input" placeholder="CVV" value={cvv} onChange={(e) => setCvv(e.target.value)} />
							</div>
						</div>
					)}
					{error && <div style={{ color: '#b91c1c', marginTop: 8 }}>{error}</div>}
					<button className="button" type="submit" style={{ marginTop: 12 }}>Place your order</button>
				</form>
				<aside className="cart-sidebar">
					<h4>Order summary</h4>
					<div>Items: {items.reduce((s, x) => s + x.quantity, 0)}</div>
					<div style={{ fontWeight: 700, marginTop: 8 }}>Total: ${subtotal.toFixed(2)}</div>
				</aside>
			</div>
		</div>
	)
}
