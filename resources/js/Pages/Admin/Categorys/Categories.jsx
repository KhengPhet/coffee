import React, { useState } from 'react'
import AppLayout from '../../../Layouts/AppLayout'
import CreateCategory from './CreateCategory'
import Edits from './Edits'
import Deletes from './Deletes'

const Categories = ({ categories = [] }) => {
    const [showCreate, setShowCreate] = useState(false)
    const [editCategory, setEditCategory] = useState(null)
    const [deleteCategory, setDeleteCategory] = useState(null)

    return (
        <div className="space-y-6">

            <div className="flex justify-between p-6 bg-white shadow rounded-xl">
                <h1 className="text-xl font-bold">Categories</h1>
                <button
                    onClick={() => setShowCreate(true)}
                    className="px-4 py-2 text-white bg-red-500 rounded"
                >
                    + Add Category
                </button>
            </div>

            <div className="p-6 bg-white shadow rounded-xl">
                <table className="w-full text-sm">
                    <thead className="bg-gray-100">
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {categories.map((cat, i) => (
                            <tr key={cat.id} className="border-t">
                                <td>{i + 1}</td>
                                <td>{cat.name}</td>
                                <td>{cat.status}</td>
                                <td className="space-x-2">
                                    <button
                                        onClick={() => setEditCategory(cat)}
                                        className="px-3 py-1 text-white bg-blue-500 rounded"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => setDeleteCategory(cat)}
                                        className="px-3 py-1 text-white bg-red-500 rounded"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showCreate && <CreateCategory onClose={() => setShowCreate(false)} />}
            {editCategory && ( <Edits category={editCategory} onClose={() => setEditCategory(null)}/>)}
            {deleteCategory && ( <Deletes category={deleteCategory} onClose={() => setDeleteCategory(null)}/>)}
        </div>
    )
}

Categories.layout = page => <AppLayout>{page}</AppLayout>

export default Categories
