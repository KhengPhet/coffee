import React from "react"
import QRCode from "react-qr-code"

const KhqrForm = ({ merchant, amount, qrValue, onClose }) => {
  return (
    <>
      {/* BACKDROP */}
      <div
        className="fixed inset-0 z-40 bg-black/40"
        onClick={onClose}
      />

      {/* MODAL */}
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="w-[320px] bg-white rounded-xl shadow-lg overflow-hidden">

          {/* HEADER */}
          <div className="px-4 py-3 font-bold text-white bg-red-600">
            KHQR
          </div>

          {/* BODY */}
          <div className="p-4 text-center">
            <p className="text-sm text-gray-500">Merchant</p>
            <p className="text-lg font-bold">{merchant}</p>

            <p className="mt-2 text-sm text-gray-500">Amount</p>
            <p className="text-xl font-bold">
              {amount.toFixed(2)} USD
            </p>

            {/* QR */}
            <div className="flex justify-center mt-4">
              <div className="p-3 border rounded-lg">
                <QRCode value={qrValue} size={180} />
              </div>
            </div>

            <p className="mt-3 text-xs text-gray-400">
              Scan with Bakong / ABA / ACLEDA
            </p>

            <button
              onClick={onClose}
              className="w-full py-2 mt-4 border rounded-lg hover:bg-gray-100"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default KhqrForm
