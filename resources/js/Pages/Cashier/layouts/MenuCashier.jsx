import React from 'react'
import { Link, usePage } from '@inertiajs/react'
import { FaCashRegister, FaShoppingCart, FaChartBar } from "react-icons/fa"
import { Menu } from "lucide-react"

const MenuCashier = ({ open, onClose }) => {
  const { url } = usePage()

  const isActive = (path) =>
    url.startsWith(path)
      ? 'text-orange-500 bg-orange-50'
      : 'text-gray-700 hover:bg-gray-100'

  return (
    <>
      {/* Backdrop */}
      {open && <div onClick={onClose} className="fixed inset-0 z-40 bg-black/30" />}

      {/* Sidebar */}
      <aside
         className={`fixed top-0 left-0 h-full w-56 bg-white z-50
        transform transition-transform duration-300
        ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        {/* HEADER WITH BAR */}
        <div className="flex items-center justify-between px-4 border-b h-14">
          <span className="font-semibold">Cashier Menu</span>

          {/* ☰ Toggle button */}
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <Menu size={18} />
          </button>
        </div>

        {/* MENU ITEMS */}
        <nav className="p-3 space-y-1">
          <Link
            href="/cashier/pos"
            onClick={onClose}
            className={`flex items-center gap-3 px-3 py-2 rounded ${isActive('/cashier/pos')}`}
          >
            <FaCashRegister />
            POS
          </Link>

          <Link
            href="/cashier/orders"
            onClick={onClose}
            className={`flex items-center gap-3 px-3 py-2 rounded ${isActive('/cashier/orders')}`}
          >
            <FaShoppingCart />
            Sales
          </Link>

          <Link
            href="/cashier/reports"
            onClick={onClose}
            className={`flex items-center gap-3 px-3 py-2 rounded ${isActive('/cashier/reports')}`}
          >
            <FaChartBar />
            Report
          </Link>
        </nav>
      </aside>
    </>
  )
}

export default MenuCashier
