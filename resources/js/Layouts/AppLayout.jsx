import React from 'react'
import { router } from '@inertiajs/react'
import Sidebar from '@/Components/Sidebar/Sidebar'
import Header from '@/Components/Header/Header'

const AppLayout = ({ children }) => {

  const logout = () => {
    router.post('/logout')
  }

  return (
    <div className="flex min-h-screen bg-slate-600">

      {/* SIDEBAR */}
      <aside className="w-[220px] bg-black text-white">
        <Sidebar />
      </aside>

      {/* MAIN AREA */}
      <div className="flex flex-col flex-1">

        {/* HEADER */}
        <header className="h-[64px] bg-black flex items-center justify-between px-6 shadow">
          <Header />

          <button
            onClick={logout}
            className="px-3 py-1 text-sm text-white bg-red-500 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </header>

        {/* PAGE CONTENT */}
        <div className="flex-1 p-4 overflow-y-auto bg-gray-100">
          {children}
        </div>

      </div>
    </div>
  )
}

export default AppLayout
