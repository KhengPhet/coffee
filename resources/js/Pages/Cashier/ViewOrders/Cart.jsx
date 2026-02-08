import React from "react"
import { FiPlus } from "react-icons/fi"

const Cart = ({ item, onAdd }) => {
  return (
    <div className="p-3 transition-all duration-300 bg-white shadow group rounded-2xl hover:shadow-xl">

      {/* IMAGE */}
      <div className="relative w-full overflow-hidden bg-gray-100 h-28 rounded-xl">
        <img
          src={item.image}
          alt={item.name}
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
        />

        {/* ADD BUTTON */}
        <button
          onClick={onAdd}
          className="absolute flex items-center justify-center text-white transition-all bg-orange-500 rounded-full shadow-lg opacity-0 bottom-2 right-2 w-9 h-9 shadow-orange-500/30 group-hover:opacity-100 active:scale-95"
        >
          <FiPlus size={18} />
        </button>
      </div>

      {/* INFO */}
      <div className="px-1 mt-3">
        <h2 className="text-sm font-semibold text-gray-800 truncate">
          {item.name}
        </h2>

        <div className="flex items-center justify-between mt-1">
          <span className="text-sm font-bold text-orange-500">
            ${item.price.toFixed(2)}
          </span>
          <span className="text-xs text-gray-400">
            Tap + to add
          </span>
        </div>
      </div>
    </div>
  )
}

export default Cart
