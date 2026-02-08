import { useForm } from '@inertiajs/react'
import React from 'react'

const Login = () => {

  const { data, setData, post, processing, errors } = useForm({
    email: '',
    password: '',
  })

  const submit = (e) => {
    e.preventDefault()
    post('/login')
  }

  return (
    <div className="flex items-center justify-center w-full h-screen bg-red-300">
      <div className="w-full max-w-md p-8 bg-white shadow-lg rounded-xl">

        <h2 className="mb-6 text-2xl font-bold text-center text-gray-800">
          Login
        </h2>

        {/* ✅ FORM */}
        <form onSubmit={submit} className="space-y-4">

          {/* EMAIL */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              placeholder="etec@coffeeshop.com"
              value={data.email}
              onChange={(e) => setData('email', e.target.value)}
              className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-red-400"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email}
              </p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              placeholder="********"
              value={data.password}
              onChange={(e) => setData('password', e.target.value)}
              className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-red-400"
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.password}
              </p>
            )}
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={processing}
            className="w-full px-4 py-2 mt-2 font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 disabled:opacity-50"
          >
            {processing ? 'Loading...' : 'Login'}
          </button>

        </form>
      </div>
    </div>
  )
}

export default Login
