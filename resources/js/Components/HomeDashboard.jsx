import React from 'react'

const HomeDashboard = () => {
  return (
    <div className=''>
      <div className='w-full h-[200px]  p-5 gap-5 grid grid-cols-4'>
        {/* left */}
        <div className="p-5 bg-white shadow rounded-xl">
          <p className="text-sm text-gray-500">Orders Today</p>
          <h1 className="mt-3 text-3xl font-bold">128</h1>
          <p className="mt-1 text-sm text-green-600">+12%</p>
        </div>

        <div className="p-5 bg-white shadow rounded-xl">
          <p className="text-sm text-gray-500">Revenue Today</p>
          <h1 className="mt-3 text-3xl font-bold">$540</h1>
          <p className="mt-1 text-sm text-green-600">+8%</p>
        </div>

        <div className="p-5 bg-white shadow rounded-xl">
          <p className="text-sm text-gray-500">Customers</p>
          <h1 className="mt-3 text-3xl font-bold">94</h1>
          <p className="mt-1 text-sm text-green-600">+5%</p>
        </div>

        <div className="p-5 bg-white shadow rounded-xl">
          <p className="text-sm text-gray-500">Avg Order</p>
          <h1 className="mt-3 text-3xl font-bold">$5.74</h1>
          <p className="mt-1 text-sm text-gray-500">Per customer</p>
        </div>

      </div>
    </div>
  )
}

export default HomeDashboard
