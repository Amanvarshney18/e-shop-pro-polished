import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import confetti from 'canvas-confetti'

function Success() {
  const orderId = Math.floor(Math.random() * 1000000)

  useEffect(() => {
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } })
  }, [])

  const handleShare = () => {
    navigator.clipboard.writeText(`Order ID: ${orderId}`)
    alert('Order ID copied to clipboard!')
  }

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-4">🎉 Order Successful!</h2>
      <p>Your Order ID: <span className="font-mono">{orderId}</span></p>
      <div className="mt-4 flex flex-col gap-2 items-center">
        <button onClick={handleShare} className="bg-gray-700 text-white py-2 px-4 rounded">Share Order ID</button>
        <Link to="/" className="bg-blue-600 text-white py-2 px-4 rounded">Continue Shopping</Link>
      </div>
    </div>
  )
}

export default Success
