import React from 'react'
import { useParams, Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import { useOrders } from '../context/OrdersContext.jsx'

export default function OrderSummary() {
	const { id } = useParams()
	const { getOrderById } = useOrders()
	const order = getOrderById(id)
	if (!order) return (
		<div>
			<Header />
			<div style={{ padding: 20 }}>Order not found. <Link to="/">Go home</Link></div>
		</div>
	)
	return (
		<div>
			<Header />
			<div style={{ padding: 20, display: 'grid', gap: 12 }}>
				<h2 style={{ marginTop: 0 }}>Thank you! Your order is confirmed.</h2>
				<div>Order ID: <strong>{order.id}</strong></div>
				<div>Placed on: {new Date(order.createdAt).toLocaleString()}</div>
				<div>Ship to: {order.customer.name}, {order.customer.address}, {order.customer.city}</div>
				<div>Payment: {order.payment.method === 'online' ? `Online (card •••• ${order.payment.cardLast4})` : 'Cash on delivery'}</div>
				<div style={{ background: '#fff', border: '1px solid #e5e7eb', borderRadius: 6, padding: 12 }}>
					<h3 style={{ marginTop: 0 }}>Items</h3>
					{order.items.map((it) => (
						<div key={it.id} style={{ display: 'grid', gridTemplateColumns: '64px 1fr auto', gap: 10, padding: '8px 0', borderBottom: '1px solid #f1f5f9' }}>
							<img src={it.image} alt={it.title} style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 6 }} />
							<div>
								<div style={{ fontWeight: 700 }}>{it.title}</div>
								<div style={{ color: '#64748b' }}>Qty: {it.quantity}</div>
							</div>
							<div style={{ fontWeight: 700 }}>${(it.price * it.quantity).toFixed(2)}</div>
						</div>
					))}
					<div style={{ textAlign: 'right', fontWeight: 800, marginTop: 8 }}>Order total: ${order.total.toFixed(2)}</div>
				</div>
				<Link to="/orders">View all orders</Link>
			</div>
		</div>
	)
}





















