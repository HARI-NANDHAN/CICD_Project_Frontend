export const categories = [
	{ id: 'electronics', name: 'Electronics' },
	{ id: 'fashion', name: 'Fashion' },
	{ id: 'home', name: 'Home & Kitchen' },
	{ id: 'beauty', name: 'Beauty' },
	{ id: 'sports', name: 'Sports' },
]

export const products = [
	// Electronics: phones
	{ id: 'el-ph-1', category: 'electronics', title: 'Smartphone Pro 128GB', price: 899, brand: 'XPhone', rating: 4.7,
		images: [
			'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1512499617640-c2f999098c83?auto=format&fit=crop&w=1200&q=60',
		],
	},
	{ id: 'el-ph-2', category: 'electronics', title: 'Pixel Max 256GB', price: 799, brand: 'Pixel', rating: 4.5,
		images: [
			'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1512499617640-c2f999098c83?auto=format&fit=crop&w=1200&q=60',
		],
	},
	// Electronics: TVs
	{ id: 'el-tv-1', category: 'electronics', title: '4K Smart TV 55"', price: 499, brand: 'VisionX', rating: 4.2,
		images: [
			'https://images.unsplash.com/photo-1583224964205-24d1aee86df8?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1527698266440-12104e498b76?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1546948630-0e6e9d1a7730?auto=format&fit=crop&w=1200&q=60',
		],
	},
	{ id: 'el-tv-2', category: 'electronics', title: 'OLED TV 65"', price: 1299, brand: 'CineView', rating: 4.6,
		images: [
			'https://images.unsplash.com/photo-1583224964205-24d1aee86df8?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1527698266440-12104e498b76?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1546948630-0e6e9d1a7730?auto=format&fit=crop&w=1200&q=60',
		],
	},
	// Electronics: Laptops
	{ id: 'el-lt-1', category: 'electronics', title: 'Ultrabook 14"', price: 1099, brand: 'NotePro', rating: 4.4,
		images: [
			'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=60',
		],
	},
	{ id: 'el-lt-2', category: 'electronics', title: 'Gaming Laptop 16"', price: 1599, brand: 'GameBox', rating: 4.5,
		images: [
			'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=1200&q=60',
		],
	},

	// Fashion: Men
	{ id: 'fa-m-1', category: 'fashion', title: 'Men\'s Denim Jacket', price: 59, brand: 'UrbanWear', rating: 4.1,
		images: [
			'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1520975979642-6458f2d7198a?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=1200&q=60',
		],
	},
	{ id: 'fa-m-2', category: 'fashion', title: 'Men\'s Running Shoes', price: 69, brand: 'Stride', rating: 4.3,
		images: [
			'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=60',
		],
	},
	// Fashion: Women
	{ id: 'fa-w-1', category: 'fashion', title: 'Women\'s Handbag', price: 79, brand: 'ElegantCo', rating: 4.4,
		images: [
			'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1542326237-94b1c5a5a2a7?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1542326237-95f19fec9a07?auto=format&fit=crop&w=1200&q=60',
		],
	},
	{ id: 'fa-w-2', category: 'fashion', title: 'Women\'s Summer Dress', price: 49, brand: 'SunStyle', rating: 4.2,
		images: [
			'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1520974735194-cc84f5907b90?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1456327102063-fb5054efe647?auto=format&fit=crop&w=1200&q=60',
		],
	},

	// Beauty
	{ id: 'be-1', category: 'beauty', title: 'Vitamin C Serum', price: 25, brand: 'GlowLab', rating: 4.6,
		images: [
			'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1585238342020-96628d1305b9?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1608571424052-7a08b3d2a63d?auto=format&fit=crop&w=1200&q=60',
		],
	},
	{ id: 'be-2', category: 'beauty', title: 'Moisturizing Cream', price: 18, brand: 'HydraSkin', rating: 4.2,
		images: [
			'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=60',
		],
	},
	// Sports
	{ id: 'sp-1', category: 'sports', title: 'Mountain Bike Helmet', price: 49, brand: 'RidePro', rating: 4.1,
		images: [
			'https://images.unsplash.com/photo-1620169917285-1dd78388bb22?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1580674285050-84817f93a9de?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1617957743089-7cba1cc403a2?auto=format&fit=crop&w=1200&q=60',
		],
	},
	{ id: 'sp-2', category: 'sports', title: 'Yoga Mat Non-slip', price: 22, brand: 'ZenFlex', rating: 4.3,
		images: [
			'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1588286840104-8957b019727f?auto=format&fit=crop&w=1200&q=60',
			'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?auto=format&fit=crop&w=1200&q=60',
		],
	},
]
