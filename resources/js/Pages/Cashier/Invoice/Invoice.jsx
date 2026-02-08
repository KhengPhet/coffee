import React from 'react'

export const Invoice = ({
     shopName = '☕ P-COFFEE',
  address = 'Phnom Penh',
  phone = '012 345 678',
  invoiceNo = 'INV-0001',
  cashier = 'Cashier',
  paymentMethod = 'CASH',
  cartItems = [],
  taxRate = 0.1,
  cash = 0,
}) => {
     const subTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  )
  const tax = subTotal * taxRate
  const total = subTotal + tax
  const change = cash - total
  return (
    <div className="w-[320px] bg-white p-4 text-sm font-mono border rounded-lg shadow">

      {/* HEADER */}
      <div className="mb-3 text-center">
        <h1 className="text-lg font-bold">{shopName}</h1>
        <p>{address}</p>
        <p>Tel: {phone}</p>
      </div>

      <hr className="my-2" />

      {/* INFO */}
      <div className="mb-2 space-y-1">
        <div className="flex justify-between">
          <span>Invoice</span>
          <span>{invoiceNo}</span>
        </div>
        <div className="flex justify-between">
          <span>Cashier</span>
          <span>{cashier}</span>
        </div>
        <div className="flex justify-between">
          <span>Payment</span>
          <span>{paymentMethod}</span>
        </div>
        <div className="flex justify-between">
          <span>Date</span>
          <span>{new Date().toLocaleString()}</span>
        </div>
      </div>

      <hr className="my-2" />

      {/* ITEMS */}
      <div className="mb-2 space-y-1">
        {cartItems.map(item => (
          <div key={item.id} className="flex justify-between">
            <span>
              {item.name} x{item.qty}
            </span>
            <span>
              ${(item.price * item.qty).toFixed(2)}
            </span>
          </div>
        ))}
      </div>

      <hr className="my-2" />

      {/* TOTAL */}
      <div className="mb-2 space-y-1">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>${subTotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Tax ({taxRate * 100}%)</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      {/* CASH */}
      {paymentMethod === 'CASH' && (
        <>
          <div className="flex justify-between">
            <span>Cash</span>
            <span>${cash.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold">
            <span>Change</span>
            <span>${change.toFixed(2)}</span>
          </div>
        </>
      )}

      <hr className="my-3" />

      {/* FOOTER */}
      <div className="text-center">
        <p>Thank you 🙏</p>
        <p>Please come again</p>
      </div>
    </div>
  )
}
