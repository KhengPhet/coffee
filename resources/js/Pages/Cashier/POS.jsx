import React, { useState } from 'react'
import AppLayout from '@/Layouts/AppLayout'
import ViewOrders from './ViewOrders/ViewOrders'
import AddToCarts from './AddToCart/AddToCarts';
import HeaderCashier from './layouts/HeaderCashier';
import MenuCashier from './layouts/MenuCashier';

const POS = () => {
  const [cartItems, setCartItems] = useState([])
  const [showMenu, setShowMenu] = useState(true)

  // add to cart
  const addToCart = (product) => {
    setCartItems(prev => {
      const exist = prev.find(i => i.id === product.id)
      if (exist) {
        return prev.map(i =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  // clear cart
  const clearCart = () => {
    setCartItems([]);
  } 

  return (
    <div className=''>

      {/* header */}
      <div className='w-[100%]  bg-pink-500 mb-2'>
        <HeaderCashier onToggleMenu={() => setShowMenu(!showMenu)} />

        {/* menu csahier */}
         <MenuCashier open={showMenu} onClose={() => setShowMenu(false)} />
      </div>
      <div className=' w-[100%] h-[670px] flex gap-2'>
        {/* left */}
        <div className='p-4 bg-white shadow-xl w-[75%] h-full rounded-xl'>
          <ViewOrders addToCart={addToCart} />
        </div>

        {/* right */}
        <div className='bg-white shadow-2xl w-[25%] h-full rounded-xl '>
          <AddToCarts cartItems={cartItems} clearCart={clearCart}/>
        </div>
      </div>
    </div>
  )
}

// POS.layout = page => <AppLayout>{page}</AppLayout>

export default POS
