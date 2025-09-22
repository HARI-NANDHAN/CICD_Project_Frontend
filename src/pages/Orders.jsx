import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import { useOrders } from '../context/OrdersContext.jsx'

export default function Orders() {
	const { orders } = useOrders()
	return (
		<div>
			<Header />
			<div style={{ padding: 20 }}>
				<h2 style={{ marginTop: 0 }}>Your Orders</h2>
				{orders.length === 0 && <div>You have no orders yet.</div>}
				<div style={{ display: 'grid', gap: 10 }}>
					{orders.map((o) => (
						<Link key={o.id} to={`/order/${o.id}`} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 10, background: '#fff', border: '1px solid #e5e7eb', borderRadius: 6, padding: 12, textDecoration: 'none', color: '#111' }}>
							<div>
								<div style={{ fontWeight: 700 }}>Order {o.id}</div>
								<div style={{ color: '#64748b' }}>{new Date(o.createdAt).toLocaleString()} • {o.items.length} items</div>
							</div>
							<div style={{ fontWeight: 800 }}>${o.total.toFixed(2)}</div>
						</Link>
					))}
				</div>
			</div>
		</div>
	)
}





















