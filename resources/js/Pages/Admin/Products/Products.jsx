import React, { useState } from 'react'
import AppLayout from '@/Layouts/AppLayout'
import CreateProducts from './CreateProducts'

const Products = ({ products = [] }) => {
  const [showCreate, setShowCreate] = useState(false)

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between p-6 bg-white shadow rounded-xl">
        <h1 className="text-xl font-bold">Products</h1>

        <button
          onClick={() => setShowCreate(true)}
          className="px-4 py-2 text-white bg-red-500 rounded-lg hover:bg-red-600"
        >
          + Add Product
        </button>
      </div>

      {/* PRODUCT TABLE */}
      <div className="p-6 overflow-x-auto bg-white shadow rounded-xl">
        <table className="w-full text-sm border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left">#</th>
              <th className="px-4 py-2 text-left">Image</th>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Category</th>
              <th className="px-4 py-2 text-left">Price</th>
              <th className="px-4 py-2 text-left">Status</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.length > 0 ? (
              products.map((p, i) => (
                <tr key={p.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{i + 1}</td>

                  {/* IMAGE */}
                  <td className="px-4 py-2">
                    {p.image ? (
                      <img
                        src={`/storage/${p.image}`}
                        alt={p.name}
                        className="object-cover w-12 h-12 rounded"
                      />
                    ) : (
                      <div className="flex items-center justify-center w-12 h-12 text-xs text-gray-400 border rounded">
                        No Image
                      </div>
                    )}
                  </td>

                  {/* NAME */}
                  <td className="px-4 py-2 font-medium">
                    {p.name}
                  </td>

                  {/* CATEGORY */}
                  <td className="px-4 py-2">
                    {p.category?.name}
                  </td>

                  {/* PRICE */}
                  <td className="px-4 py-2">
                    ${Number(p.price).toFixed(2)}
                  </td>

                  {/* STATUS */}
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 text-xs rounded-full
                        ${p.status === 'active'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'}`}
                    >
                      {p.status}
                    </span>
                  </td>

                  {/* ACTIONS */}
                  <td className="px-4 py-2 space-x-2">
                    <button className="px-3 py-1 text-white bg-blue-500 rounded hover:bg-blue-600">
                      Edit
                    </button>
                    <button className="px-3 py-1 text-white bg-red-500 rounded hover:bg-red-600">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="py-10 text-center text-gray-500">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* CREATE PRODUCT MODAL */}
      {showCreate && (
        <CreateProducts onClose={() => setShowCreate(false)} />
      )}

    </div>
  )
}

Products.layout = page => <AppLayout>{page}</AppLayout>
export default Products
