import React, { useContext, useState } from 'react'
import { CartContext } from '../context/CartContext'
import { Link } from 'react-router-dom'

function Cart() {
  const { cart, removeFromCart, incrementQty, decrementQty, total } = useContext(CartContext)
  const [coupon, setCoupon] = useState('')
  const [discount, setDiscount] = useState(0)

  if (cart.length === 0) {
    return (
      <div className="text-center">
        <img src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png" alt="Empty Cart" className="h-40 mx-auto mb-4"/>
        <p>Your cart is empty.</p>
        <Link to="/" className="mt-4 inline-block bg-blue-600 text-white py-2 px-4 rounded">Go Shopping</Link>
      </div>
    )
  }

  const applyCoupon = () => {
    if (coupon === 'SAVE10') {
      setDiscount(total * 0.1)
    } else {
      setDiscount(0)
      alert('Invalid coupon')
    }
  }

  const finalTotal = total - discount
  const deliveryDate = new Date()
  deliveryDate.setDate(deliveryDate.getDate() + 5)

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>
      <div className="flex flex-col gap-4">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center border p-2 rounded">
            <img src={item.image} alt={item.name} className="h-16 w-16 object-cover rounded mr-4" />
            <div className="flex-1">
              <h3 className="font-semibold">{item.name}</h3>
              <p>₹{item.price} x {item.qty} = ₹{item.price * item.qty}</p>
              <div className="flex gap-2 mt-2">
                <button onClick={() => decrementQty(item.id)} className="px-2 bg-gray-300 rounded">-</button>
                <button onClick={() => incrementQty(item.id)} className="px-2 bg-gray-300 rounded">+</button>
                <button onClick={() => removeFromCart(item.id)} className="px-2 bg-red-500 text-white rounded">Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <input type="text" placeholder="Coupon code" value={coupon} onChange={(e) => setCoupon(e.target.value)} className="border p-2 rounded mr-2"/>
        <button onClick={applyCoupon} className="bg-blue-600 text-white py-2 px-4 rounded">Apply</button>
      </div>
      <div className="mt-6 text-right">
        <p className="text-lg">Subtotal: ₹{total}</p>
        {discount > 0 && <p className="text-green-600">Discount: -₹{discount}</p>}
        <p className="text-lg font-bold">Total: ₹{finalTotal}</p>
        <p className="text-sm text-gray-600">Estimated Delivery: {deliveryDate.toDateString()}</p>
        <Link to="/checkout" className="mt-2 inline-block bg-blue-600 text-white py-2 px-4 rounded">Proceed to Checkout</Link>
      </div>
    </div>
  )
}

export default Cart
