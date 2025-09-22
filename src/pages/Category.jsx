import React, { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import Header from '../components/Header.jsx'
import CategoryBar from '../components/CategoryBar.jsx'
import FiltersSidebar from '../components/FiltersSidebar.jsx'
import ProductCard from '../components/ProductCard.jsx'
import ProductModal from '../components/ProductModal.jsx'
import { categories, products } from '../data/products.js'

const PAGE_SIZE = 8

export default function Category() {
	const { id } = useParams()
	const cat = categories.find((c) => c.id === id) || categories[0]
	const [filters, setFilters] = useState({ price: { min: null, max: null }, brands: [], rating: null })
	const [page, setPage] = useState(1)
	const [active, setActive] = useState(null)

	const scoped = useMemo(() => products.filter((p) => p.category === cat.id), [cat])
	const filtered = useMemo(() => {
		return scoped.filter((p) => {
			if (filters.price.min != null && p.price < filters.price.min) return false
			if (filters.price.max != null && p.price > filters.price.max) return false
			if (filters.brands.length && !filters.brands.includes(p.brand)) return false
			if (filters.rating != null && p.rating < filters.rating) return false
			return true
		})
	}, [scoped, filters])

	const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
	const current = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

	return (
		<div>
			<Header />
			<CategoryBar categories={categories} />
			<div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 16, padding: 14 }}>
				<FiltersSidebar allProducts={scoped} onChange={(f) => { setFilters(f); setPage(1) }} />
				<div>
					<h2 style={{ marginTop: 0 }}>{cat.name}</h2>
					<div className="grid" style={{ marginTop: 10 }}>
						{current.map((p) => (
							<ProductCard key={p.id} product={p} onOpen={setActive} />
						))}
					</div>
					<div style={{ marginTop: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
						<button disabled={page <= 1} onClick={() => setPage((n) => Math.max(1, n - 1))}>Prev</button>
						<div>Page {page} of {totalPages}</div>
						<button disabled={page >= totalPages} onClick={() => setPage((n) => Math.min(totalPages, n + 1))}>Next</button>
					</div>
				</div>
			</div>
			<ProductModal product={active} onClose={() => setActive(null)} />
		</div>
	)
}





















