import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { OrdersProvider } from './context/OrdersContext.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Cart from './pages/Cart.jsx'
import Category from './pages/Category.jsx'
import Checkout from './pages/Checkout.jsx'
import Orders from './pages/Orders.jsx'
import OrderSummary from './pages/OrderSummary.jsx'

export default function App() {
	return (
		<AuthProvider>
			<CartProvider>
				<OrdersProvider>
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/login" element={<Login />} />
						<Route path="/signup" element={<Signup />} />
						<Route path="/cart" element={<Cart />} />
						<Route path="/checkout" element={<Checkout />} />
						<Route path="/category/:id" element={<Category />} />
						<Route path="/orders" element={<Orders />} />
						<Route path="/order/:id" element={<OrderSummary />} />
					</Routes>
				</OrdersProvider>
			</CartProvider>
		</AuthProvider>
	)
}
