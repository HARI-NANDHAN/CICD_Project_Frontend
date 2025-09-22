import React from 'react'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product, onOpen }) {
	const { add } = useCart()
	
	const handleAddToCart = () => {
		console.log('Adding to cart:', product)
		add(product, 1)
		alert(`${product.title} added to cart!`)
	}
	
	return (
		<div className="card">
			<img src={product.images[0]} alt={product.title} />
			<div className="card-body">
				<h4 className="card-title">{product.title}</h4>
				<div className="card-price">${product.price}</div>
				<button className="card-btn" onClick={handleAddToCart}>Add to Cart</button>
				<button className="tile-link" style={{ marginTop: 6 }} onClick={() => onOpen?.(product)}>View details</button>
			</div>
		</div>
	)
}






