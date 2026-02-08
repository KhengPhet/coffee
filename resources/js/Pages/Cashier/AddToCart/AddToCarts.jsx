import React, { useRef, useState } from "react"
import { LuBox, LuClipboardList } from "react-icons/lu"
import { Invoice } from "../Invoice/Invoice"
import KhqrForm from "./KhqrForm"

const AddToCarts = ({ cartItems, clearCart }) => {
  const [tab, setTab] = useState("cart") // table | cart | order
  const [method, setMethod] = useState("cash")
  const [showInvoice, setShowInvoice] = useState(false)
  const [showQr, setShowQr] = useState(false)

  const printRef = useRef(null)

  /* ================= CALC ================= */
  const subTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  )
  const tax = subTotal * 0.1
  const total = subTotal + tax

  /* ================= PRINT ================= */
  const handlePrint = () => {
    const win = window.open("", "", "width=380,height=600")
    win.document.write(`
      <html>
        <head>
          <title>Invoice</title>
          <style>
            body { font-family: monospace; padding: 10px; }
          </style>
        </head>
        <body>
          ${printRef.current.innerHTML}
        </body>
      </html>
    `)
    win.document.close()
    win.focus()
    win.print()
    win.close()
  }

  return (
    <div className="flex flex-col h-full bg-white shadow rounded-2xl">

      {/* ================= TOP TABS ================= */}
      <div className="grid grid-cols-2 gap-2 p-3">
        <button
          onClick={() => setTab("table")}
          className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-dashed
            ${tab === "table"
              ? "bg-slate-100 border-slate-600 font-bold"
              : "border-slate-300 text-slate-500"
            }`}
        >
          <LuBox size={20} />
          Table View
        </button>

        <button
          onClick={() => setTab("cart")}
          className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-dashed
            ${tab === "cart"
              ? "bg-slate-100 border-slate-600 font-bold"
              : "border-slate-300 text-slate-500"
            }`}
        >
          <LuClipboardList size={20} />
          Current Order
        </button>
      </div>

      {/* ================= TABLE VIEW ================= */}
      {tab === "table" && (
        <div className="grid flex-1 grid-cols-2 gap-3 p-4">
          {["Table 1", "Table 2", "Table 3", "Table 4"].map((t) => (
            <div
              key={t}
              className="h-[90px] rounded-xl border border-green-400 bg-green-100
                         flex flex-col items-center justify-center"
            >
              <p className="font-bold">{t}</p>
              <p className="text-sm text-green-700">Available</p>
            </div>
          ))}
        </div>
      )}

      {/* ================= CART ================= */}
      {tab === "cart" && !showInvoice && (
        <>
          {/* ITEMS */}
          <div className="flex-1 p-4 space-y-3 overflow-y-auto border-t">
            {cartItems.length === 0 && (
              <p className="text-center text-slate-400">
                No items added yet
              </p>
            )}

            {cartItems.map(item => (
              <div key={item.id} className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="object-cover w-12 h-12 border rounded-lg"
                />
                <div className="flex-1">
                  <p className="text-sm font-semibold">{item.name}</p>
                  <p className="text-xs text-slate-500">x {item.qty}</p>
                </div>
                <span className="text-sm font-bold">
                  ${(item.price * item.qty).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          {/* SUMMARY */}
          <div className="p-4 space-y-2 text-sm border-t">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (10%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between pt-2 text-base font-bold border-t">
              <span>Total</span>
              <span className="text-orange-500">${total.toFixed(2)}</span>
            </div>
          </div>

          {/* PAYMENT */}
          <div className="grid grid-cols-2 gap-3 px-4">
            <button
              onClick={() => {
                setMethod("qr")
                setShowQr(true)
              }}
              className={`py-3 rounded-xl border font-semibold
                ${method === "qr"
                  ? "bg-blue-500 text-white"
                  : "bg-white hover:bg-slate-50"
                }`}
            >
              QR CODE
            </button>

            <button
              onClick={() => setMethod("cash")}
              className={`py-3 rounded-xl border font-semibold
                ${method === "cash"
                  ? "bg-green-500 text-white"
                  : "bg-white hover:bg-slate-50"
                }`}
            >
              CASH
            </button>
          </div>

          {/* ACTION */}
          <div className="p-4">
            <button
              disabled={cartItems.length === 0}
              onClick={() => setShowInvoice(true)}
              className="w-full py-4 font-bold text-white bg-red-500 rounded-xl disabled:opacity-50 active:scale-95"
            >
              Place Order
            </button>
          </div>
        </>
      )}

      {/* ================= INVOICE ================= */}
      {showInvoice && (
        <div className="p-4 overflow-y-auto">
          <div ref={printRef}>
            <Invoice
              cartItems={cartItems}
              paymentMethod={method.toUpperCase()}
              cashier="Admin"
              invoiceNo={`INV-${Date.now()}`}
              cash={20}
            />
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            <button
              onClick={() => setShowInvoice(false)}
              className="py-3 border rounded-xl"
            >
              Back
            </button>

            <button
              onClick={() => {
                handlePrint()
                clearCart()
                setShowInvoice(false)
                setTab("cart")
                setMethod("cash")
              }}
              className="py-3 text-white bg-green-500 rounded-xl"
            >
              Confirm & Print
            </button>
          </div>
        </div>
      )}

      {/* ================= KHQR ================= */}
      {showQr && (
        <KhqrForm
          merchant="KHENG PHET"
          amount={total}
          qrValue={`KHQR-${total}`}
          onClose={() => setShowQr(false)}
        />
      )}
    </div>
  )
}

export default AddToCarts
