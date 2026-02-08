import { usePage } from '@inertiajs/react'
import React from 'react'

const Header = () => {
  const { component } = usePage()
  
  const titles = {
    'Admin/Dashboard': 'Dashboard',
    'Admin/Products/Products': 'Products',
    'Admin/Category/Categories': 'Categories',
    'Cashier/POS': 'POS'
  }
  
  return (
    <div className="flex items-center justify-between w-full h-full">

      {/* LEFT */}
      <h1 className="text-lg font-semibold text-white">
         {titles[component] || 'Admin Panel'}
      </h1>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        
        {/* Profile */}
        <div className="flex items-center justify-center w-10 h-10 bg-white rounded-full cursor-pointer">
          <span className="font-bold text-black">
            A
          </span>
        </div>
        
        {/* Notification */}
        <button className="relative text-white hover:text-gray-200 me-5">
          🔔
          <span className="absolute w-2 h-2 bg-red-500 rounded-full -top-1 -right-1"></span>
        </button>
      </div>

    </div>
  )
}

export default Header
