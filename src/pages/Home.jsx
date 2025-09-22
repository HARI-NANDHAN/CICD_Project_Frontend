import React, { useMemo, useState } from 'react'
import Header from '../components/Header.jsx'
import CategoryBar from '../components/CategoryBar.jsx'
import ProductCard from '../components/ProductCard.jsx'
import ProductModal from '../components/ProductModal.jsx'
import { categories, products } from '../data/products.js'

export default function Home() {
	const [selectedCat, setSelectedCat] = useState(null)
	const [active, setActive] = useState(null)

	// Fallback categories in case import fails
	const fallbackCategories = [
		{ id: 'electronics', name: 'Electronics' },
		{ id: 'fashion', name: 'Fashion' },
		{ id: 'home', name: 'Home & Kitchen' },
		{ id: 'beauty', name: 'Beauty' },
		{ id: 'sports', name: 'Sports' },
	]

	const categoriesToUse = categories && categories.length > 0 ? categories : fallbackCategories

	const filtered = useMemo(() => selectedCat ? products.filter((p) => p.category === selectedCat.id) : products, [selectedCat])

	return (
		<div>
			<Header />
			<CategoryBar categories={categoriesToUse} onSelect={setSelectedCat} />
			<section className="hero"><div className="hero-shade" /></section>
			<div className="container">
				<div className="grid">
					<div className="tile">
						<h3>Top picks in Electronics</h3>
						<img className="tile-img" src="https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1200&q=60" alt="Electronics" />
						<a className="tile-link" href="#">Shop now</a>
					</div>
					<div className="tile">
						<h3>Home & Kitchen favorites</h3>
						<img className="tile-img" src="https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=1200&q=60" alt="Home" />
						<a className="tile-link" href="#">See more</a>
					</div>
					<div className="tile">
						<h3>Trending in Fashion</h3>
						<img className="tile-img" src="https://images.unsplash.com/photo-1503342217505-b0a15cf70489?auto=format&fit=crop&w=1200&q=60" alt="Fashion" />
						<a className="tile-link" href="#">Explore</a>
					</div>
					<div className="tile">
						<h3>Beauty essentials</h3>
						<img className="tile-img" src="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=1200&q=60" alt="Beauty" />
						<a className="tile-link" href="#">Discover</a>
					</div>
				</div>

				<h3 style={{ marginTop: 20 }}>Products {selectedCat ? `in ${selectedCat.name}` : ''}</h3>
				<div className="grid" style={{ marginTop: 10 }}>
					{filtered.map((p) => (
						<ProductCard key={p.id} product={p} onOpen={setActive} />
					))}
				</div>
			</div>
			<ProductModal product={active} onClose={() => setActive(null)} />
		</div>
	)
}






