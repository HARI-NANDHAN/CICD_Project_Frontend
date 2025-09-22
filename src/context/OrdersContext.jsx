import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { ordersAPI } from '../services/api.js'

const OrdersContext = createContext(null)

export function OrdersProvider({ children }) {
	const [orders, setOrders] = useState([])
	const [loading, setLoading] = useState(false)

	// Load orders from backend when component mounts
	useEffect(() => {
		loadOrders()
	}, [])

	const loadOrders = async () => {
		try {
			setLoading(true)
			const backendOrders = await ordersAPI.getMyOrders()
			setOrders(backendOrders)
		} catch (error) {
			console.error('Failed to load orders:', error)
			// Keep existing orders if backend fails
		} finally {
			setLoading(false)
		}
	}

	const createOrder = async ({ customer, payment }, items, total) => {
		try {
			setLoading(true)
			
			// Convert items to backend format
			const orderItems = items.map(item => ({
				productId: item.id, // Assuming item has an id field
				quantity: item.quantity
			}))

			// Prepare order data for backend
			const orderData = {
				name: customer.name,
				address: customer.address,
				city: customer.city,
				paymentMethod: payment.method,
				paymentRef: payment.cardLast4 ? `****${payment.cardLast4}` : 'CASH',
				items: orderItems
			}

			// Send to backend
			const response = await ordersAPI.createOrder(orderData)
			
			// Create local order object for immediate UI update
			const localOrder = {
				id: response.orderId,
				createdAt: new Date().toISOString(),
				customer,
				payment,
				items,
				total: response.total
			}

			// Update local state
			setOrders((prev) => [localOrder, ...prev])
			
			return localOrder
		} catch (error) {
			console.error('Failed to create order:', error)
			throw error
		} finally {
			setLoading(false)
		}
	}

	const getOrders = () => orders
	const getOrderById = (id) => orders.find((o) => o.id === id) || null

	const value = useMemo(() => ({ 
		orders, 
		loading,
		createOrder, 
		getOrders, 
		getOrderById,
		refreshOrders: loadOrders
	}), [orders, loading])
	
	return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
}

export function useOrders() { const ctx = useContext(OrdersContext); if (!ctx) throw new Error('useOrders inside provider'); return ctx }











