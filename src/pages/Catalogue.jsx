import React, { useContext, useState } from 'react'
import products from '../data/data'
import { CartContext } from '../context/CartContext'

function Catalogue() {
  const { addToCart } = useContext(CartContext)

  const categories = ['Shoes', 'Clothing', 'Electronics', 'Accessories', 'Sports']
  const [search, setSearch] = useState('')
  const [selectedCategories, setSelectedCategories] = useState([])
  const [sort, setSort] = useState('')
  const [minPrice, setMinPrice] = useState(0)
  const [maxPrice, setMaxPrice] = useState(100000)

  const handleCategoryChange = (cat) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== cat))
    } else {
      setSelectedCategories([...selectedCategories, cat])
    }
  }

  let filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  if (selectedCategories.length > 0) {
    filtered = filtered.filter((p) => selectedCategories.includes(p.category))
  }

  filtered = filtered.filter((p) => p.price >= minPrice && p.price <= maxPrice)

  if (sort === 'low-high') {
    filtered.sort((a, b) => a.price - b.price)
  } else if (sort === 'high-low') {
    filtered.sort((a, b) => b.price - a.price)
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Products</h2>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-60"
        />
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="border p-2 rounded">
          <option value="">Sort</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
        <div className="flex items-center gap-2">
          <input type="number" value={minPrice} onChange={(e) => setMinPrice(Number(e.target.value))} className="border p-1 w-20 rounded" placeholder="Min" />
          -
          <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="border p-1 w-20 rounded" placeholder="Max" />
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mb-6">
        {categories.map((cat) => (
          <label key={cat} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={selectedCategories.includes(cat)}
              onChange={() => handleCategoryChange(cat)}
            />
            {cat}
          </label>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((p, index) => (
          <div key={p.id} className="border rounded shadow p-4 flex flex-col hover:shadow-lg transition">
            <div className="relative">
              <img src={p.image} alt={p.name} className="h-40 w-full object-cover mb-2 rounded" />
              {index % 2 === 0 && (
                <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">Sale</span>
              )}
              {index % 3 === 0 && (
                <span className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded">New</span>
              )}
            </div>
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-gray-600">₹{p.price}</p>
            <button onClick={() => addToCart(p)} className="mt-auto bg-green-600 text-white py-1 rounded hover:bg-green-700">Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Catalogue
