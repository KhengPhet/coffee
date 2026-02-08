import { router } from '@inertiajs/react'
import React from 'react'

const Deletes = ({ category, onClose }) => {
    const handleDelete = () => {
        router.delete(`/categories/${category.id}`, {
            preserveState: false,   // ✅ force refresh list
            onSuccess: () => {
                onClose && onClose()
            }
        })
    }
    return (
        <div>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                <div className="w-full max-w-sm p-6 bg-white shadow-lg rounded-xl">

                    <h2 className="mb-3 text-lg font-bold text-red-600">
                        Delete Category
                    </h2>

                    <p className="text-sm text-gray-600">
                        Are you sure you want to delete
                        <span className="font-semibold text-black"> {category.name}</span> ?
                    </p>

                    <div className="flex justify-end gap-3 mt-5">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 border rounded-lg hover:bg-gray-100"
                        >
                            No
                        </button>

                        <button
                            onClick={handleDelete}
                            className="px-4 py-2 text-white bg-red-500 rounded-lg hover:bg-red-600"
                        >
                            Yes, Delete
                        </button>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Deletes
