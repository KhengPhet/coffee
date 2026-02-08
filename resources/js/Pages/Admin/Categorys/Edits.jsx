import React, { useState } from 'react'
import { router } from '@inertiajs/react'   // ✅ IMPORTANT

const Edits = ({ category, onClose }) => {
  const [form, setForm] = useState({
    name: category.name,
    status: category.status,
  })

  const [processing, setProcessing] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setProcessing(true)

    router.put(`/categories/${category.id}`, form, {
      preserveState: false,   // ✅ force refresh list
      onSuccess: () => {
        setProcessing(false)
        onClose && onClose()
      },
      onError: () => {
        setProcessing(false)
      },
    })
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-md p-6 bg-white rounded-xl">

        <h2 className="mb-4 text-lg font-bold">Edit Category</h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-2 border rounded"
            required
          />

          <select
            value={form.status}
            onChange={e => setForm({ ...form, status: e.target.value })}
            className="w-full px-4 py-2 border rounded"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={processing}
              className={`px-4 py-2 text-white rounded
                ${processing ? 'bg-blue-300' : 'bg-blue-500 hover:bg-blue-600'}`}
            >
              {processing ? 'Updating...' : 'Update'}
            </button>
          </div>

        </form>

      </div>
    </div>
  )
}

export default Edits
