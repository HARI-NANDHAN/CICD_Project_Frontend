import React, { useMemo, useState } from 'react'

export default function FiltersSidebar({ allProducts, onChange }) {
	const brands = useMemo(() => Array.from(new Set(allProducts.map(p => p.brand))).sort(), [allProducts])
	const [min, setMin] = useState('')
	const [max, setMax] = useState('')
	const [checked, setChecked] = useState({})
	const [rating, setRating] = useState(null)

	const emit = (next = {}) => {
		onChange?.({
			price: { min: min ? Number(min) : null, max: max ? Number(max) : null },
			brands: Object.keys(checked).filter((b) => checked[b]),
			rating: rating,
			...next,
		})
	}

	return (
		<aside style={{ background: '#fff', padding: 14, borderRadius: 6, border: '1px solid #e5e7eb', position: 'sticky', top: 10, alignSelf: 'start' }}>
			<h4 style={{ marginTop: 0 }}>Filters</h4>
			<div style={{ marginBottom: 12 }}>
				<div style={{ fontWeight: 700, marginBottom: 6 }}>Price</div>
				<div style={{ display: 'flex', gap: 8 }}>
					<input placeholder="Min" value={min} onChange={(e) => { setMin(e.target.value); emit() }} style={input} />
					<input placeholder="Max" value={max} onChange={(e) => { setMax(e.target.value); emit() }} style={input} />
				</div>
			</div>
			<div style={{ marginBottom: 12 }}>
				<div style={{ fontWeight: 700, marginBottom: 6 }}>Brand</div>
				<div style={{ display: 'grid', gap: 6 }}>
					{brands.map((b) => (
						<label key={b} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
							<input type="checkbox" checked={!!checked[b]} onChange={(e) => { const next = { ...checked, [b]: e.target.checked }; setChecked(next); emit({ }) }} />
							<span>{b}</span>
						</label>
					))}
				</div>
			</div>
			<div>
				<div style={{ fontWeight: 700, marginBottom: 6 }}>Rating</div>
				<div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
					{[4.5, 4.0, 3.5].map((r) => (
						<button key={r} onClick={() => { setRating(r); emit() }} style={{ padding: '6px 10px', borderRadius: 16, border: '1px solid #e5e7eb', background: rating === r ? '#ffd814' : '#fff' }}>{r}+ stars</button>
					))}
					<button onClick={() => { setRating(null); emit() }} style={{ padding: '6px 10px', borderRadius: 16, border: '1px solid #e5e7eb', background: '#fff' }}>Any</button>
				</div>
			</div>
		</aside>
	)
}

const input = { width: '100%', padding: 8, borderRadius: 6, border: '1px solid #e5e7eb' }





















