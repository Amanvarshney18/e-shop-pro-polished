import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

function Checkout() {
  const { cart, total, clearCart } = useContext(CartContext)
  const navigate = useNavigate()

  const user = JSON.parse(localStorage.getItem('user'))

  const handleOrder = (e) => {
    e.preventDefault()
    clearCart()
    navigate('/success')
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      <form onSubmit={handleOrder} className="flex flex-col gap-4">
        <input type="text" placeholder="Full Name" defaultValue={user?.name || ''} className="border p-2 rounded" required />
        <input type="text" placeholder="Phone" className="border p-2 rounded" required />
        <input type="text" placeholder="Address" className="border p-2 rounded" required />
        <input type="text" placeholder="City" className="border p-2 rounded" required />
        <input type="text" placeholder="Pincode" className="border p-2 rounded" required />
        <select className="border p-2 rounded" required>
          <option>Cash on Delivery</option>
          <option>UPI</option>
          <option>Card</option>
        </select>
        <select className="border p-2 rounded" required>
          <option>Standard Delivery (5-7 days)</option>
          <option>Express Delivery (2-3 days)</option>
        </select>
        <div className="bg-gray-100 p-4 rounded">
          <h3 className="font-semibold mb-2">Order Summary</h3>
          {cart.map((item) => (
            <p key={item.id}>{item.name} x {item.qty} = ₹{item.price * item.qty}</p>
          ))}
          <p className="font-bold mt-2">Total: ₹{total}</p>
        </div>
        <button type="submit" className="bg-green-600 text-white py-2 rounded">Place Order</button>
      </form>
    </div>
  )
}

export default Checkout
