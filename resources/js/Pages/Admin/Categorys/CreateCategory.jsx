import React, { useState } from 'react'
import { router, usePage } from '@inertiajs/react'

const CreateCategory = ({ onClose }) => {
    const { errors } = usePage().props

    const [form, setForm] = useState({
        name: '',
        status: 'active',
    })

    const [processing, setProcessing] = useState(false)

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setProcessing(true)

        router.post('/categories', form, {
            preserveScroll: true,
            preserveState: false, // 🔥 IMPORTANT
            onSuccess: () => {
                setForm({ name: '', status: 'active' })
                setProcessing(false)
                onClose && onClose()
            },
            onError: () => {
                setProcessing(false)
            },
        })
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

            <div className="w-full max-w-md p-6 bg-white shadow-lg rounded-xl">

                {/* HEADER */}
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold">Create Category</h2>
                    <button
                        onClick={() => onClose && onClose()}
                        className="text-xl text-gray-500 hover:text-red-500"
                    >
                        ×
                    </button>
                </div>

                {/* FORM */}
                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* NAME */}
                    <div>
                        <label className="block mb-1 text-sm font-medium">
                            Category Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2
                ${errors?.name ? 'border-red-500 focus:ring-red-400' : 'focus:ring-red-400'}`}
                            placeholder="Enter category name"
                        />
                        {errors?.name && (
                            <p className="mt-1 text-xs text-red-500">{errors.name}</p>
                        )}
                    </div>

                    {/* STATUS */}
                    <div>
                        <label className="block mb-1 text-sm font-medium">
                            Status
                        </label>
                        <select
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-400"
                        >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                        {errors?.status && (
                            <p className="mt-1 text-xs text-red-500">{errors.status}</p>
                        )}
                    </div>

                    {/* ACTIONS */}
                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={() => onClose && onClose()}
                            className="px-4 py-2 border rounded-lg hover:bg-gray-100"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={processing}
                            className={`px-4 py-2 text-white rounded-lg
                ${processing ? 'bg-red-300 cursor-not-allowed' : 'bg-red-500 hover:bg-red-600'}`}
                        >
                            {processing ? 'Saving...' : 'Save'}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    )
}

export default CreateCategory
