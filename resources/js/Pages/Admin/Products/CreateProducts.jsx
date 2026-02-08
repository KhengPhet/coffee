import { router, usePage } from '@inertiajs/react'
import React, { useState } from 'react'

const CreateProducts = ({ onClose }) => {
  const { categories, errors } = usePage().props

  const [form, setForm] = useState({
    name: '',
    category_id: '',
    price: '',
    status: 'active',
    image: null,
  })

  const [processing, setProcessing] = useState(false)

  const handleChange = (e) => {
    const { name, value, files } = e.target

    setForm({
      ...form,
      [name]: files ? files[0] : value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setProcessing(true)

    const data = new FormData()
    Object.keys(form).forEach(key => {
      if (form[key] !== null) {
        data.append(key, form[key])
      }
    })

    router.post('/products', data, {
      forceFormData: true, // ✅ IMPORTANT
      preserveState: false,
      onSuccess: () => {
        setProcessing(false)
        onClose && onClose()
      },
      onError: () => setProcessing(false),
    })
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-md p-6 bg-white rounded-xl">

        <h2 className="mb-4 text-lg font-bold">Create Product</h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Product name"
            className="w-full px-4 py-2 border rounded"
          />

          <select
            name="category_id"
            value={form.category_id}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded"
          >
            <option value="">Select category</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>

          <input
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="Price"
            className="w-full px-4 py-2 border rounded"
          />

          {/* ✅ IMAGE INPUT */}
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded"
          />
          {errors?.image && (
            <p className="text-xs text-red-500">{errors.image}</p>
          )}

          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded">
              Cancel
            </button>
            <button
              type="submit"
              disabled={processing}
              className="px-4 py-2 text-white bg-red-500 rounded"
            >
              {processing ? 'Saving...' : 'Save'}
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default CreateProducts
