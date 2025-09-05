import React, { useContext, useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import logo from '../assets/logo.png'

function Navbar() {
  const { cart } = useContext(CartContext)
  const [user, setUser] = useState(null)
  const [search, setSearch] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const stored = localStorage.getItem('user')
    if (stored) setUser(JSON.parse(stored))
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('user')
    setUser(null)
    navigate('/')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    navigate('/?search=' + search)
  }

  return (
    <nav className="bg-blue-600 text-white p-4 flex flex-wrap justify-between items-center gap-4">
      <Link to="/" className="flex items-center gap-2">
        <img src={logo} alt="E-Shop Pro" className="h-8" />
        <span className="text-xl font-bold">E-Shop Pro</span>
      </Link>
      <form onSubmit={handleSearch} className="flex-1 max-w-md mx-4 flex">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full p-2 rounded text-black"
        />
        <button type="submit" className="ml-2 bg-white text-blue-600 px-4 rounded">Search</button>
      </form>
      <div className="flex items-center gap-4">
        <Link to="/cart" className="hover:underline">
          Cart ({cart.length})
        </Link>
        {user ? (
          <>
            <span>Hello, {user.name}</span>
            <button onClick={handleLogout} className="bg-red-500 px-2 py-1 rounded">Logout</button>
          </>
        ) : (
          <Link to="/login" className="hover:underline">Login</Link>
        )}
      </div>
    </nav>
  )
}

export default Navbar
