import React from 'react'
import { createPortal } from 'react-dom'
import { useCart } from '../context/CartContext.jsx'

export default function ProductModal({ product, onClose }) {
	const { add } = useCart()
	if (!product) return null
	return createPortal(
		<div style={overlay} onClick={onClose}>
			<div style={panel} onClick={(e) => e.stopPropagation()}>
				<button style={close} onClick={onClose}>×</button>
				<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
					<img src={product.images[0]} alt={product.title} style={{ width: '100%', borderRadius: 6 }} />
					<div>
						<h2 style={{ marginTop: 0 }}>{product.title}</h2>
						<div style={{ color: '#b12704', fontWeight: 700, fontSize: 20 }}>${product.price}</div>
						<div style={{ marginTop: 10, color: '#374151' }}>Ships from Online shop. Sold by Online shop.</div>
						<button className="card-btn" style={{ marginTop: 12 }} onClick={() => add(product, 1)}>Add to Cart</button>
					</div>
				</div>
			</div>
		</div>, document.body)
}

const overlay = { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'grid', placeItems: 'center', zIndex: 50 }
const panel = { width: 'min(900px, 92vw)', background: '#fff', borderRadius: 8, padding: 16, border: '1px solid #e5e7eb', position: 'relative' }
const close = { position: 'absolute', top: 8, right: 10, border: 'none', background: 'transparent', fontSize: 24, cursor: 'pointer' }
