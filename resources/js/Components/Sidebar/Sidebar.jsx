import React, { useState } from 'react'
import { Link, usePage } from '@inertiajs/react'
import { MdDashboard } from "react-icons/md"
import {
  FaCoffee,
  FaTags,
  FaWarehouse,
  FaShoppingCart,
  FaUsers,
  FaUserTie,
  FaChartBar,
  FaCog,
  FaCashRegister,
  FaChevronDown,
  FaChevronUp,
  FaArrowDown,
  FaArrowUp,
  FaTruck,
  FaClipboardList
} from "react-icons/fa"


const Sidebar = () => {
  const { url } = usePage()
  const [inventoryOpen, setInventoryOpen] = useState(
    url.startsWith('/inventory')
  )

  const isActive = (path) =>
    url.startsWith(path)
      ? 'bg-red-500 text-white'
      : 'hover:bg-red-500'

  return (
    <aside className="h-screen w-[200px] bg-black text-white p-4">

      {/* LOGO */}
      <h1 className="mb-8 text-2xl font-bold text-center">
        ☕ P-Coffee
      </h1>

      {/* MENU */}
      <ul className="space-y-2 text-sm">

        {/* Dashboard */}
        <li>
          <Link
            href="/dashboard"
            className={`flex items-center gap-3 px-3 py-2 rounded transition ${isActive('/dashboard')}`}
          >
            <MdDashboard size={18} />
            <span>Dashboard</span>
          </Link>
        </li>

        {/* POS */}
        <li>
          <Link
            href="/pos"
            className={`flex items-center gap-3 px-3 py-2 rounded transition ${isActive('/pos')}`}
          >
            <FaCashRegister size={16} />
            <span>POS</span>
          </Link>
        </li>

        {/* Products */}
        <li>
          <Link
            href="/products"
            className={`flex items-center gap-3 px-3 py-2 rounded transition ${isActive('/products')}`}
          >
            <FaCoffee size={16} />
            <span>Products</span>
          </Link>
        </li>

        {/* Categories */}
        <li>
          <Link
            href="/categories"
            className={`flex items-center gap-3 px-3 py-2 rounded transition ${isActive('/categories')}`}
          >
            <FaTags size={16} />
            <span>Categories</span>
          </Link>
        </li>

        {/* ✅ Inventory Dropdown */}
        <li>
          <button
            onClick={() => setInventoryOpen(!inventoryOpen)}
            className={`w-full flex items-center justify-between px-3 py-2 rounded transition
              ${url.startsWith('/inventory') ? 'bg-red-500 text-white' : 'hover:bg-red-500'}`}
          >
            <div className="flex items-center gap-3">
              <FaWarehouse size={16} />
              <span>Inventory</span>
            </div>
            {inventoryOpen ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />}
          </button>

          {inventoryOpen && (
            <ul className="mt-1 ml-8 space-y-1 text-gray-300">
              <li>
                <Link
                  href="/inventory/stock-in"
                  className="flex items-center gap-2 px-2 py-1 rounded hover:text-white"
                >
                  <FaArrowDown size={12} />
                  <span>Stock In</span>
                </Link>
              </li>

              <li>
                <Link
                  href="/inventory/stock-out"
                  className="flex items-center gap-2 px-2 py-1 rounded hover:text-white"
                >
                  <FaArrowUp size={12} />
                  <span>Stock Out</span>
                </Link>
              </li>

              <li>
                <Link
                  href="/inventory/suppliers"
                  className="flex items-center gap-2 px-2 py-1 rounded hover:text-white"
                >
                  <FaTruck size={12} />
                  <span>Suppliers</span>
                </Link>
              </li>

              <li>
                <Link
                  href="/inventory/report"
                  className="flex items-center gap-2 px-2 py-1 rounded hover:text-white"
                >
                  <FaClipboardList size={12} />
                  <span>Stock Report</span>
                </Link>
              </li>
            </ul>
          )}

        </li>

        {/* Sales */}
        <li>
          <Link
            href="/sales"
            className={`flex items-center gap-3 px-3 py-2 rounded transition ${isActive('/sales')}`}
          >
            <FaShoppingCart size={16} />
            <span>Sales</span>
          </Link>
        </li>

        {/* Customers */}
        <li>
          <Link
            href="/customers"
            className={`flex items-center gap-3 px-3 py-2 rounded transition ${isActive('/customers')}`}
          >
            <FaUsers size={16} />
            <span>Customers</span>
          </Link>
        </li>

        {/* Employees */}
        <li>
          <Link
            href="/employees"
            className={`flex items-center gap-3 px-3 py-2 rounded transition ${isActive('/employees')}`}
          >
            <FaUserTie size={16} />
            <span>Employees</span>
          </Link>
        </li>

        {/* Reports */}
        <li>
          <Link
            href="/reports"
            className={`flex items-center gap-3 px-3 py-2 rounded transition ${isActive('/reports')}`}
          >
            <FaChartBar size={16} />
            <span>Reports</span>
          </Link>
        </li>

        {/* Settings */}
        <li>
          <Link
            href="/settings"
            className={`flex items-center gap-3 px-3 py-2 rounded transition ${isActive('/settings')}`}
          >
            <FaCog size={16} />
            <span>Settings</span>
          </Link>
        </li>

      </ul>
    </aside>
  )
}

export default Sidebar
