import React from 'react'

export default function CategoryBar({ categories, onSelect }) {
	return (
		<div className="category-bar">
			<div className="container">
				<div className="category-list">
					<button 
						className="category-btn" 
						onClick={() => onSelect && onSelect(null)}
					>
						All Categories
					</button>
					{categories && categories.map((category) => (
						<button 
							key={category.id}
							className="category-btn" 
							onClick={() => onSelect && onSelect(category)}
						>
							{category.name}
						</button>
					))}
					{!categories && (
						<div style={{color: '#fff', padding: '10px'}}>
							No categories loaded
						</div>
					)}
				</div>
			</div>
		</div>
	)
}



