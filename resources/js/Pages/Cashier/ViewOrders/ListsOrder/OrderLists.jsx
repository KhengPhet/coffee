import React from 'react'

const OrderLists = ({ orders = [] }) => {
  if (orders.length === 0) {
    return (
      <p className="mt-10 text-center text-gray-400">
        No items
      </p>
    )
  }
  return (
    <div>
      <div className='p-3 space-y-3'>
        {orders.map(or => (
          <div key={or.id} className='p-3 bg-white border shadow-sm rounded-xl'>
            <div className='flex justify-between text-sm'>
              <span>#{or.id}</span>
              <span>{or.method.toUpperCase()}</span>
            </div>
            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>${or.total.toFixed(2)}</span>
            </div>

            <p className="text-xs text-gray-500">
              {or.date}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default OrderLists
