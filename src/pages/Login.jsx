import React from 'react'

function Login() {
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
      <form className="flex flex-col gap-4">
        <input type="email" placeholder="Email" className="border p-2 rounded" />
        <input type="password" placeholder="Password" className="border p-2 rounded" />
        <button className="bg-blue-600 text-white py-2 rounded">Login</button>
      </form>
      <p className="text-sm mt-4 text-center">Don't have an account? <a href="/register" className="text-blue-600">Register</a></p>
    </div>
  )
}

export default Login
