import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const KEY = 'amazon_style_cart'

export function CartProvider({ children }) {
	const [items, setItems] = useState([])
	useEffect(() => { const raw = localStorage.getItem(KEY); if (raw) { try { setItems(JSON.parse(raw)) } catch {} } }, [])
	useEffect(() => { localStorage.setItem(KEY, JSON.stringify(items)) }, [items])

	const add = (p, q = 1) => setItems((prev) => {
		const i = prev.findIndex((x) => x.id === p.id)
		if (i >= 0) { const next = [...prev]; next[i] = { ...next[i], quantity: next[i].quantity + q }; return next }
		return [...prev, { id: p.id, title: p.title, image: p.images?.[0], price: p.price, quantity: q }]
	})
	const remove = (id) => setItems((prev) => prev.filter((x) => x.id !== id))
	const clear = () => setItems([])
	const setQuantity = (id, q) => setItems((prev) => prev.map((x) => x.id === id ? { ...x, quantity: Math.max(1, q) } : x))
	const count = items.reduce((s, x) => s + x.quantity, 0)
	const subtotal = items.reduce((s, x) => s + x.price * x.quantity, 0)
	const value = useMemo(() => ({ items, add, remove, clear, setQuantity, count, subtotal }), [items, count, subtotal])
	return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() { const ctx = useContext(CartContext); if (!ctx) throw new Error('useCart inside provider'); return ctx }





















